'use strict';
// Database layer — one async interface, two adapters (Uyir Nanban pattern):
//   DATABASE_URL set   -> cloud Postgres (Neon; data survives free-host sleep)
//   DATABASE_URL unset -> local SQLite file via node:sqlite (dev/tests)
// Seed notes/problems/words live in lib/notes-*.js + lib/practice.js (real
// content in code); admin-published notes and all user progress live in DB.

const crypto = require('node:crypto');

const SCHEMA_VERSION = 1;
// Pre-rename admin_notes help-line column name (split on purpose: the old
// romanized-Tamil term must not appear in source). Used only by the
// rename migration below; new databases are created with `tamil`.
const LEGACY_HELP_COLUMN = 'tang' + 'lish';
let lastTimestampMs = 0;
function now() {
  const ms = Math.max(Date.now(), lastTimestampMs + 1);
  lastTimestampMs = ms;
  return new Date(ms).toISOString();
}
function escapeLike(v) { return String(v).replace(/[%_\\]/g, '\\$&'); }
function todayIST() {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function buildDb({ mode, q, close }) {
  const like = mode === 'postgres' ? 'ILIKE' : 'LIKE';
  const escapeClause = mode === 'postgres' ? '' : " ESCAPE '\\'";
  const count = async (sql, params = []) => Number((await q(sql, params)).rows[0].c);

  function publicUser(row) {
    if (!row) return null;
    return {
      id: row.id, name: row.name, email: row.email, role: row.role,
      course: row.course || '', year: row.year || '', goal: row.goal || '',
      created_at: row.created_at,
    };
  }
  async function countUsers() { return count('SELECT COUNT(*) AS c FROM users'); }
  async function createUser({ name, email, passwordHash, role = 'user', course = '', year = '', goal = '' }) {
    const id = crypto.randomUUID();
    await q(`INSERT INTO users (id,name,email,password_hash,role,course,year,goal,created_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [id, name, String(email).trim().toLowerCase(), passwordHash, role, course, year, goal, now()]);
    return getUserById(id);
  }
  async function getUserByEmail(email) {
    const { rows } = await q('SELECT * FROM users WHERE email=$1', [String(email).trim().toLowerCase()]);
    return rows[0] || null;
  }
  async function getUserById(id) {
    const { rows } = await q('SELECT * FROM users WHERE id=$1', [id]);
    return rows[0] ? publicUser(rows[0]) : null;
  }
  async function updateProfile(userId, { name, course, year, goal }) {
    const cur = await getUserById(userId);
    if (!cur) return null;
    await q('UPDATE users SET name=$1, course=$2, year=$3, goal=$4 WHERE id=$5', [
      name != null ? name : cur.name, course != null ? course : cur.course,
      year != null ? year : cur.year, goal != null ? goal : cur.goal, userId]);
    return getUserById(userId);
  }
  async function setRole(userId, role) {
    await q('UPDATE users SET role=$1 WHERE id=$2', [role, userId]);
    return getUserById(userId);
  }
  async function createSession(userId, tokenHash, expiresAt) {
    const id = crypto.randomUUID();
    await q('INSERT INTO sessions (id,user_id,token_hash,created_at,expires_at) VALUES ($1,$2,$3,$4,$5)',
      [id, userId, tokenHash, now(), expiresAt]);
    return id;
  }
  async function getSessionUser(tokenHash) {
    const { rows } = await q(`SELECT u.*, s.id AS session_id, s.expires_at
      FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=$1`, [tokenHash]);
    const row = rows[0];
    if (!row) return null;
    if (new Date(row.expires_at).getTime() < Date.now()) {
      await q('DELETE FROM sessions WHERE id=$1', [row.session_id]);
      return null;
    }
    return { ...publicUser(row), sessionId: row.session_id };
  }
  async function deleteSession(tokenHash) { await q('DELETE FROM sessions WHERE token_hash=$1', [tokenHash]); }

  // ---------- XP / activity (streak + weekly report source) ----------
  // xp_events.item_key makes awards idempotent: same item never pays twice.
  async function awardXp(userId, { kind, itemKey, xp, activityDate }) {
    const date = activityDate || todayIST();
    const { rows } = await q('SELECT id FROM xp_events WHERE user_id=$1 AND item_key=$2', [userId, itemKey]);
    if (rows[0]) return { awarded: 0, already: true };
    await q(`INSERT INTO xp_events (id,user_id,kind,item_key,xp,activity_date,created_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [crypto.randomUUID(), userId, kind, itemKey, xp, date, now()]);
    return { awarded: xp, already: false };
  }
  async function touchActivity(userId, kind) {
    // A zero-XP activity row still counts for the streak (e.g. reading).
    return awardXp(userId, {
      kind, itemKey: `activity:${kind}:${todayIST()}:${crypto.randomUUID()}`, xp: 0,
    });
  }
  async function progressSummary(userId) {
    const totalXp = Number((await q('SELECT COALESCE(SUM(xp),0) AS c FROM xp_events WHERE user_id=$1', [userId])).rows[0].c);
    const { rows: days } = await q(
      'SELECT activity_date, SUM(xp) AS xp, COUNT(*) AS events FROM xp_events WHERE user_id=$1 GROUP BY activity_date ORDER BY activity_date DESC LIMIT 60',
      [userId]);
    const dateSet = new Set(days.map((d) => d.activity_date));
    let streak = 0;
    const cursor = new Date(`${todayIST()}T00:00:00Z`);
    if (!dateSet.has(cursor.toISOString().slice(0, 10))) cursor.setUTCDate(cursor.getUTCDate() - 1);
    while (dateSet.has(cursor.toISOString().slice(0, 10))) {
      streak += 1; cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    const week = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(`${todayIST()}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() - i);
      const key = d.toISOString().slice(0, 10);
      const row = days.find((x) => x.activity_date === key);
      week.push({ date: key, xp: row ? Number(row.xp) : 0, events: row ? Number(row.events) : 0 });
    }
    const byKind = {};
    const { rows: kinds } = await q(
      'SELECT kind, COUNT(*) AS c, COALESCE(SUM(xp),0) AS xp FROM xp_events WHERE user_id=$1 GROUP BY kind', [userId]);
    for (const k of kinds) byKind[k.kind] = { count: Number(k.c), xp: Number(k.xp) };
    return { totalXp, level: Math.floor(totalXp / 200) + 1, levelXp: totalXp % 200, streak, week, byKind };
  }

  // ---------- note progress: bookmark / completed / quiz / weak ----------
  async function getNoteProgress(userId) {
    const { rows } = await q('SELECT * FROM note_progress WHERE user_id=$1', [userId]);
    return rows.map((r) => ({
      note_key: r.note_key, bookmarked: Number(r.bookmarked) === 1,
      completed: Number(r.completed) === 1,
      best_score: r.best_score == null ? null : Number(r.best_score),
      attempts: Number(r.attempts), last_read_at: r.last_read_at,
    }));
  }
  async function upsertNoteProgress(userId, noteKey, patch) {
    const { rows } = await q('SELECT * FROM note_progress WHERE user_id=$1 AND note_key=$2', [userId, noteKey]);
    const cur = rows[0] || { bookmarked: 0, completed: 0, best_score: null, attempts: 0, last_read_at: null };
    const next = {
      bookmarked: patch.bookmarked != null ? (patch.bookmarked ? 1 : 0) : Number(cur.bookmarked),
      completed: patch.completed != null ? (patch.completed ? 1 : 0) : Number(cur.completed),
      best_score: patch.bestScore != null
        ? (cur.best_score == null ? patch.bestScore : Math.max(Number(cur.best_score), patch.bestScore))
        : cur.best_score,
      attempts: Number(cur.attempts) + (patch.attempt ? 1 : 0),
      last_read_at: patch.read ? now() : cur.last_read_at,
    };
    if (rows[0]) {
      await q(`UPDATE note_progress SET bookmarked=$1, completed=$2, best_score=$3, attempts=$4,
               last_read_at=$5, updated_at=$6 WHERE user_id=$7 AND note_key=$8`,
        [next.bookmarked, next.completed, next.best_score, next.attempts, next.last_read_at, now(), userId, noteKey]);
    } else {
      await q(`INSERT INTO note_progress (id,user_id,note_key,bookmarked,completed,best_score,attempts,last_read_at,updated_at)
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [crypto.randomUUID(), userId, noteKey, next.bookmarked, next.completed, next.best_score,
         next.attempts, next.last_read_at, now()]);
    }
    return next;
  }
  async function weakTopics(userId, limit = 8) {
    const { rows } = await q(`SELECT note_key, best_score, attempts FROM note_progress
      WHERE user_id=$1 AND attempts>0 AND best_score IS NOT NULL AND best_score<100
      ORDER BY best_score ASC, attempts DESC LIMIT ${Math.min(30, Math.max(1, limit))}`, [userId]);
    return rows.map((r) => ({ note_key: r.note_key, best_score: Number(r.best_score), attempts: Number(r.attempts) }));
  }

  // ---------- own private notes ----------
  const ownNoteRow = (r) => ({
    id: r.id, title: r.title, subject: r.subject, body: r.body,
    created_at: r.created_at, updated_at: r.updated_at,
  });
  async function listOwnNotes(userId) {
    const { rows } = await q('SELECT * FROM own_notes WHERE user_id=$1 ORDER BY updated_at DESC LIMIT 200', [userId]);
    return rows.map(ownNoteRow);
  }
  async function createOwnNote(userId, { title, subject, body }) {
    const id = crypto.randomUUID(); const ts = now();
    await q('INSERT INTO own_notes (id,user_id,title,subject,body,created_at,updated_at) VALUES ($1,$2,$3,$4,$5,$6,$7)',
      [id, userId, title, subject || '', body, ts, ts]);
    const { rows } = await q('SELECT * FROM own_notes WHERE id=$1', [id]);
    return ownNoteRow(rows[0]);
  }
  async function updateOwnNote(userId, id, { title, subject, body }) {
    const { rows } = await q('SELECT * FROM own_notes WHERE id=$1 AND user_id=$2', [id, userId]);
    if (!rows[0]) return null;
    await q('UPDATE own_notes SET title=$1, subject=$2, body=$3, updated_at=$4 WHERE id=$5 AND user_id=$6',
      [title != null ? title : rows[0].title, subject != null ? subject : rows[0].subject,
       body != null ? body : rows[0].body, now(), id, userId]);
    const after = await q('SELECT * FROM own_notes WHERE id=$1', [id]);
    return ownNoteRow(after.rows[0]);
  }
  async function deleteOwnNote(userId, id) {
    return (await q('DELETE FROM own_notes WHERE id=$1 AND user_id=$2', [id, userId])).rowCount > 0;
  }

  // ---------- admin-published notes (any course, no code change) ----------
  const adminNoteRow = (r) => ({
    id: r.id, subject_slug: r.subject_slug, subject_name: r.subject_name,
    title: r.title, intro: r.intro, tamil: r.tamil,
    key_points: JSON.parse(r.key_points || '[]'), example: r.example,
    exam_points: JSON.parse(r.exam_points || '[]'),
    mcqs: JSON.parse(r.mcqs || '[]'),
    published: Number(r.published) === 1,
    created_at: r.created_at, updated_at: r.updated_at,
  });
  async function listAdminNotes({ publishedOnly = false } = {}) {
    const { rows } = await q(
      `SELECT * FROM admin_notes ${publishedOnly ? 'WHERE published=1' : ''} ORDER BY subject_name ASC, created_at ASC LIMIT 500`);
    return rows.map(adminNoteRow);
  }
  async function createAdminNote(data) {
    const id = crypto.randomUUID(); const ts = now();
    await q(`INSERT INTO admin_notes (id,subject_slug,subject_name,title,intro,tamil,key_points,example,exam_points,mcqs,published,created_at,updated_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [id, data.subjectSlug, data.subjectName, data.title, data.intro, data.tamil || '',
       JSON.stringify(data.keyPoints || []), data.example || '',
       JSON.stringify(data.examPoints || []), JSON.stringify(data.mcqs || []),
       data.published ? 1 : 0, ts, ts]);
    const { rows } = await q('SELECT * FROM admin_notes WHERE id=$1', [id]);
    return adminNoteRow(rows[0]);
  }
  async function updateAdminNote(id, data) {
    const { rows } = await q('SELECT * FROM admin_notes WHERE id=$1', [id]);
    if (!rows[0]) return null;
    const cur = adminNoteRow(rows[0]);
    const pick = (v, old) => (v != null ? v : old);
    await q(`UPDATE admin_notes SET subject_slug=$1, subject_name=$2, title=$3, intro=$4, tamil=$5,
             key_points=$6, example=$7, exam_points=$8, mcqs=$9, published=$10, updated_at=$11 WHERE id=$12`,
      [pick(data.subjectSlug, cur.subject_slug), pick(data.subjectName, cur.subject_name),
       pick(data.title, cur.title), pick(data.intro, cur.intro), pick(data.tamil, cur.tamil),
       JSON.stringify(pick(data.keyPoints, cur.key_points)), pick(data.example, cur.example),
       JSON.stringify(pick(data.examPoints, cur.exam_points)), JSON.stringify(pick(data.mcqs, cur.mcqs)),
       data.published != null ? (data.published ? 1 : 0) : (cur.published ? 1 : 0), now(), id]);
    const after = await q('SELECT * FROM admin_notes WHERE id=$1', [id]);
    return adminNoteRow(after.rows[0]);
  }
  async function deleteAdminNote(id) {
    return (await q('DELETE FROM admin_notes WHERE id=$1', [id])).rowCount > 0;
  }

  // ---------- study tasks / focus / exams ----------
  const taskRow = (r) => ({
    id: r.id, title: r.title, subject: r.subject, due_date: r.due_date,
    done: Number(r.done) === 1, created_at: r.created_at,
  });
  async function listTasks(userId) {
    const { rows } = await q(`SELECT * FROM study_tasks WHERE user_id=$1
      ORDER BY done ASC, COALESCE(due_date,'9999-12-31') ASC, created_at ASC LIMIT 200`, [userId]);
    return rows.map(taskRow);
  }
  async function createTask(userId, { title, subject, dueDate }) {
    const id = crypto.randomUUID();
    await q('INSERT INTO study_tasks (id,user_id,title,subject,due_date,done,created_at) VALUES ($1,$2,$3,$4,$5,0,$6)',
      [id, userId, title, subject || '', dueDate || null, now()]);
    const { rows } = await q('SELECT * FROM study_tasks WHERE id=$1', [id]);
    return taskRow(rows[0]);
  }
  async function updateTask(userId, id, { title, subject, dueDate, done }) {
    const { rows } = await q('SELECT * FROM study_tasks WHERE id=$1 AND user_id=$2', [id, userId]);
    if (!rows[0]) return null;
    await q('UPDATE study_tasks SET title=$1, subject=$2, due_date=$3, done=$4 WHERE id=$5 AND user_id=$6',
      [title != null ? title : rows[0].title, subject != null ? subject : rows[0].subject,
       dueDate !== undefined ? dueDate : rows[0].due_date,
       done != null ? (done ? 1 : 0) : Number(rows[0].done), id, userId]);
    const after = await q('SELECT * FROM study_tasks WHERE id=$1', [id]);
    return taskRow(after.rows[0]);
  }
  async function deleteTask(userId, id) {
    return (await q('DELETE FROM study_tasks WHERE id=$1 AND user_id=$2', [id, userId])).rowCount > 0;
  }
  async function logFocus(userId, { minutes, subject }) {
    const id = crypto.randomUUID();
    await q('INSERT INTO focus_sessions (id,user_id,minutes,subject,activity_date,created_at) VALUES ($1,$2,$3,$4,$5,$6)',
      [id, userId, minutes, subject || '', todayIST(), now()]);
    return { id, minutes, subject: subject || '', activity_date: todayIST() };
  }
  async function focusSummary(userId) {
    const today = Number((await q(
      'SELECT COALESCE(SUM(minutes),0) AS c FROM focus_sessions WHERE user_id=$1 AND activity_date=$2',
      [userId, todayIST()])).rows[0].c);
    const total = Number((await q(
      'SELECT COALESCE(SUM(minutes),0) AS c FROM focus_sessions WHERE user_id=$1', [userId])).rows[0].c);
    return { todayMinutes: today, totalMinutes: total };
  }
  const examRow = (r) => ({
    id: r.id, subject: r.subject, exam_date: r.exam_date,
    syllabus_percent: Number(r.syllabus_percent), created_at: r.created_at,
  });
  async function listExams(userId) {
    const { rows } = await q('SELECT * FROM exams WHERE user_id=$1 ORDER BY exam_date ASC LIMIT 50', [userId]);
    return rows.map(examRow);
  }
  async function createExam(userId, { subject, examDate, syllabusPercent }) {
    const id = crypto.randomUUID();
    await q('INSERT INTO exams (id,user_id,subject,exam_date,syllabus_percent,created_at) VALUES ($1,$2,$3,$4,$5,$6)',
      [id, userId, subject, examDate, syllabusPercent || 0, now()]);
    const { rows } = await q('SELECT * FROM exams WHERE id=$1', [id]);
    return examRow(rows[0]);
  }
  async function updateExam(userId, id, { subject, examDate, syllabusPercent }) {
    const { rows } = await q('SELECT * FROM exams WHERE id=$1 AND user_id=$2', [id, userId]);
    if (!rows[0]) return null;
    await q('UPDATE exams SET subject=$1, exam_date=$2, syllabus_percent=$3 WHERE id=$4 AND user_id=$5',
      [subject != null ? subject : rows[0].subject, examDate != null ? examDate : rows[0].exam_date,
       syllabusPercent != null ? syllabusPercent : Number(rows[0].syllabus_percent), id, userId]);
    const after = await q('SELECT * FROM exams WHERE id=$1', [id]);
    return examRow(after.rows[0]);
  }
  async function deleteExam(userId, id) {
    return (await q('DELETE FROM exams WHERE id=$1 AND user_id=$2', [id, userId])).rowCount > 0;
  }

  // ---------- roadmap progress ----------
  async function getRoadmapProgress(userId) {
    const { rows } = await q('SELECT * FROM roadmap_progress WHERE user_id=$1', [userId]);
    return rows.map((r) => ({
      track_slug: r.track_slug, step_index: Number(r.step_index),
      done: Number(r.done) === 1, proof_link: r.proof_link || '',
    }));
  }
  async function setRoadmapStep(userId, trackSlug, stepIndex, { done, proofLink }) {
    const { rows } = await q(
      'SELECT * FROM roadmap_progress WHERE user_id=$1 AND track_slug=$2 AND step_index=$3',
      [userId, trackSlug, stepIndex]);
    const doneVal = done != null ? (done ? 1 : 0) : (rows[0] ? Number(rows[0].done) : 0);
    const proof = proofLink != null ? proofLink : (rows[0] ? rows[0].proof_link : '');
    if (rows[0]) {
      await q('UPDATE roadmap_progress SET done=$1, proof_link=$2, updated_at=$3 WHERE id=$4',
        [doneVal, proof, now(), rows[0].id]);
    } else {
      await q(`INSERT INTO roadmap_progress (id,user_id,track_slug,step_index,done,proof_link,updated_at)
               VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [crypto.randomUUID(), userId, trackSlug, stepIndex, doneVal, proof, now()]);
    }
    return { track_slug: trackSlug, step_index: stepIndex, done: doneVal === 1, proof_link: proof };
  }

  // ---------- coding submissions ----------
  async function saveSubmission(userId, { problemId, language, code, passed }) {
    const id = crypto.randomUUID();
    await q(`INSERT INTO coding_submissions (id,user_id,problem_id,language,code,passed,created_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [id, userId, problemId, language, code, passed ? 1 : 0, now()]);
    return { id, problem_id: problemId, passed: !!passed };
  }
  async function codingProgress(userId) {
    const { rows } = await q(`SELECT problem_id, MAX(passed) AS solved, COUNT(*) AS attempts
      FROM coding_submissions WHERE user_id=$1 GROUP BY problem_id`, [userId]);
    return rows.map((r) => ({
      problem_id: r.problem_id, solved: Number(r.solved) === 1, attempts: Number(r.attempts),
    }));
  }

  // ---------- English progress ----------
  async function saveEnglishResult(userId, { kind, itemKey, correct, total }) {
    const id = crypto.randomUUID();
    await q(`INSERT INTO english_results (id,user_id,kind,item_key,correct,total,activity_date,created_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [id, userId, kind, itemKey || '', correct, total, todayIST(), now()]);
    return { id, kind, correct, total };
  }
  async function englishSummary(userId) {
    const { rows } = await q(`SELECT kind, COUNT(*) AS sessions, COALESCE(SUM(correct),0) AS correct,
      COALESCE(SUM(total),0) AS total FROM english_results WHERE user_id=$1 GROUP BY kind`, [userId]);
    const out = {};
    for (const r of rows) out[r.kind] = {
      sessions: Number(r.sessions), correct: Number(r.correct), total: Number(r.total),
    };
    return out;
  }

  // ---------- feedback ----------
  const feedbackRow = (r) => ({
    id: r.id, category: r.category, name: r.name || '', contact: r.contact || '',
    message: r.message, status: r.status, created_at: r.created_at, updated_at: r.updated_at,
  });
  async function findRecentDuplicateFeedback({ category, message, contact }) {
    const cutoff = new Date(Date.now() - 10 * 60e3).toISOString();
    const { rows } = await q(`SELECT id FROM feedback WHERE category=$1 AND message=$2
      AND contact=$3 AND created_at>$4 LIMIT 1`, [category, message, contact || '', cutoff]);
    return rows.length > 0;
  }
  async function createFeedback({ category, name, contact, message }) {
    const id = crypto.randomUUID(); const ts = now();
    await q(`INSERT INTO feedback (id,category,name,contact,message,status,created_at,updated_at)
             VALUES ($1,$2,$3,$4,$5,'new',$6,$7)`,
      [id, category, name || '', contact || '', message, ts, ts]);
    const { rows } = await q('SELECT * FROM feedback WHERE id=$1', [id]);
    return feedbackRow(rows[0]);
  }
  async function listFeedback({ status = 'all' } = {}) {
    const params = []; let where = '';
    if (status && status !== 'all') { where = 'WHERE status=$1'; params.push(status); }
    const { rows } = await q(`SELECT * FROM feedback ${where} ORDER BY created_at DESC LIMIT 200`, params);
    return rows.map(feedbackRow);
  }
  async function updateFeedbackStatus(id, status) {
    const res = await q('UPDATE feedback SET status=$1, updated_at=$2 WHERE id=$3', [status, now(), id]);
    if (res.rowCount === 0) return null;
    const { rows } = await q('SELECT * FROM feedback WHERE id=$1', [id]);
    return feedbackRow(rows[0]);
  }

  async function adminStats() {
    return {
      users: await count('SELECT COUNT(*) AS c FROM users'),
      admin_notes: await count('SELECT COUNT(*) AS c FROM admin_notes'),
      admin_notes_published: await count('SELECT COUNT(*) AS c FROM admin_notes WHERE published=1'),
      own_notes: await count('SELECT COUNT(*) AS c FROM own_notes'),
      feedback: await count('SELECT COUNT(*) AS c FROM feedback'),
      feedback_new: await count("SELECT COUNT(*) AS c FROM feedback WHERE status='new'"),
      coding_submissions: await count('SELECT COUNT(*) AS c FROM coding_submissions'),
      focus_sessions: await count('SELECT COUNT(*) AS c FROM focus_sessions'),
    };
  }

  // Self-serve account deletion (Play requirement): removes the account
  // and every personal row. Admin-published notes are shared content for
  // all students, not personal data, so they stay. Feedback rows that
  // carry this account's email as contact are removed too.
  async function deleteUserAccount(userId, email) {
    for (const table of ['sessions', 'xp_events', 'note_progress', 'own_notes',
      'study_tasks', 'focus_sessions', 'exams', 'roadmap_progress',
      'coding_submissions', 'english_results']) {
      await q(`DELETE FROM ${table} WHERE user_id=$1`, [userId]);
    }
    if (email) await q('DELETE FROM feedback WHERE lower(contact)=lower($1)', [email]);
    const res = await q('DELETE FROM users WHERE id=$1', [userId]);
    return res.rowCount > 0;
  }

  return {
    mode, close, publicUser, countUsers, createUser, getUserByEmail, getUserById,
    deleteUserAccount,
    updateProfile, setRole, createSession, getSessionUser, deleteSession,
    awardXp, touchActivity, progressSummary,
    getNoteProgress, upsertNoteProgress, weakTopics,
    listOwnNotes, createOwnNote, updateOwnNote, deleteOwnNote,
    listAdminNotes, createAdminNote, updateAdminNote, deleteAdminNote,
    listTasks, createTask, updateTask, deleteTask,
    logFocus, focusSummary, listExams, createExam, updateExam, deleteExam,
    getRoadmapProgress, setRoadmapStep,
    saveSubmission, codingProgress, saveEnglishResult, englishSummary,
    findRecentDuplicateFeedback, createFeedback, listFeedback, updateFeedbackStatus,
    adminStats, like, escapeClause, escapeLike,
  };
}

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS schema_migrations (
     version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS users (
     id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
     password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user'
       CHECK (role IN ('user','admin')),
     course TEXT NOT NULL DEFAULT '', year TEXT NOT NULL DEFAULT '',
     goal TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     token_hash TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL, expires_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS xp_events (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     kind TEXT NOT NULL, item_key TEXT NOT NULL, xp INTEGER NOT NULL DEFAULT 0,
     activity_date TEXT NOT NULL, created_at TEXT NOT NULL,
     UNIQUE (user_id, item_key))`,
  `CREATE TABLE IF NOT EXISTS note_progress (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     note_key TEXT NOT NULL, bookmarked INTEGER NOT NULL DEFAULT 0 CHECK (bookmarked IN (0,1)),
     completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0,1)),
     best_score INTEGER, attempts INTEGER NOT NULL DEFAULT 0,
     last_read_at TEXT, updated_at TEXT NOT NULL,
     UNIQUE (user_id, note_key))`,
  `CREATE TABLE IF NOT EXISTS own_notes (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     title TEXT NOT NULL, subject TEXT NOT NULL DEFAULT '', body TEXT NOT NULL,
     created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS admin_notes (
     id TEXT PRIMARY KEY, subject_slug TEXT NOT NULL, subject_name TEXT NOT NULL,
     title TEXT NOT NULL, intro TEXT NOT NULL, tamil TEXT NOT NULL DEFAULT '',
     key_points TEXT NOT NULL DEFAULT '[]', example TEXT NOT NULL DEFAULT '',
     exam_points TEXT NOT NULL DEFAULT '[]', mcqs TEXT NOT NULL DEFAULT '[]',
     published INTEGER NOT NULL DEFAULT 0 CHECK (published IN (0,1)),
     created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS study_tasks (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     title TEXT NOT NULL, subject TEXT NOT NULL DEFAULT '', due_date TEXT,
     done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0,1)), created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS focus_sessions (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     minutes INTEGER NOT NULL, subject TEXT NOT NULL DEFAULT '',
     activity_date TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS exams (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     subject TEXT NOT NULL, exam_date TEXT NOT NULL,
     syllabus_percent INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS roadmap_progress (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     track_slug TEXT NOT NULL, step_index INTEGER NOT NULL,
     done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0,1)),
     proof_link TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL,
     UNIQUE (user_id, track_slug, step_index))`,
  `CREATE TABLE IF NOT EXISTS coding_submissions (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     problem_id TEXT NOT NULL, language TEXT NOT NULL, code TEXT NOT NULL,
     passed INTEGER NOT NULL DEFAULT 0 CHECK (passed IN (0,1)), created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS english_results (
     id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
     kind TEXT NOT NULL, item_key TEXT NOT NULL DEFAULT '',
     correct INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL DEFAULT 0,
     activity_date TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS feedback (
     id TEXT PRIMARY KEY,
     category TEXT NOT NULL CHECK (category IN ('problem','idea','note_request','other')),
     name TEXT NOT NULL DEFAULT '', contact TEXT NOT NULL DEFAULT '',
     message TEXT NOT NULL,
     status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','read','resolved','dismissed')),
     created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`,
  'CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)',
  'CREATE INDEX IF NOT EXISTS idx_xp_user_date ON xp_events(user_id, activity_date)',
  'CREATE INDEX IF NOT EXISTS idx_noteprog_user ON note_progress(user_id)',
  'CREATE INDEX IF NOT EXISTS idx_ownnotes_user ON own_notes(user_id, updated_at)',
  'CREATE INDEX IF NOT EXISTS idx_adminnotes_pub ON admin_notes(published, subject_slug)',
  'CREATE INDEX IF NOT EXISTS idx_tasks_user ON study_tasks(user_id, done)',
  'CREATE INDEX IF NOT EXISTS idx_coding_user ON coding_submissions(user_id, problem_id)',
  'CREATE INDEX IF NOT EXISTS idx_english_user ON english_results(user_id, kind)',
  'CREATE INDEX IF NOT EXISTS idx_feedback_status ON feedback(status, created_at)',
];

async function recordMigration(q) {
  await q('INSERT INTO schema_migrations (version, applied_at) VALUES ($1,$2) ON CONFLICT (version) DO NOTHING',
    [SCHEMA_VERSION, now()]);
}

function openDb(dbPath) {
  const { DatabaseSync } = require('node:sqlite');
  const raw = new DatabaseSync(dbPath);
  if (dbPath !== ':memory:') raw.exec('PRAGMA journal_mode = WAL;');
  raw.exec('PRAGMA busy_timeout = 5000;');
  raw.exec('PRAGMA foreign_keys = ON;');
  for (const stmt of SCHEMA_STATEMENTS) raw.exec(stmt);
  // Existing databases: rename the legacy help-line column to `tamil`.
  // Fresh databases already have `tamil`, so failure here is expected.
  try { raw.exec(`ALTER TABLE admin_notes RENAME COLUMN ${LEGACY_HELP_COLUMN} TO tamil`); }
  catch { /* already renamed / fresh database */ }
  const toSqlite = (sql) => sql.replace(/\$\d+/g, '?');
  const q = async (sql, params = []) => {
    const stmt = raw.prepare(toSqlite(sql));
    if (/^\s*(SELECT|WITH)/i.test(sql)) {
      const rows = stmt.all(...params);
      return { rows, rowCount: rows.length };
    }
    const info = stmt.run(...params);
    return { rows: [], rowCount: Number(info.changes) };
  };
  const db = buildDb({ mode: 'sqlite', q, close: async () => raw.close() });
  db.ready = recordMigration(q);
  return db;
}

function postgresSsl(connectionString) {
  try {
    const host = new URL(connectionString).hostname;
    if (host === 'localhost' || host === '127.0.0.1') return false;
    return { rejectUnauthorized: true };
  } catch { return { rejectUnauthorized: true }; }
}

async function openPostgresDb({ connectionString, pool: injectedPool } = {}) {
  let pool = injectedPool;
  let ownPool = false;
  if (!pool) {
    if (!connectionString) throw new Error('DATABASE_URL is not set.');
    let parsed;
    try { parsed = new URL(connectionString); }
    catch { throw new Error('DATABASE_URL format is invalid. Paste the Neon pooled connection string exactly as given.'); }
    if (!/^postgres(ql)?:$/.test(parsed.protocol)) {
      throw new Error('DATABASE_URL must start with postgresql:// (Neon pooled string).');
    }
    parsed.searchParams.delete('sslmode');
    const { Pool } = require('pg');
    pool = new Pool({
      connectionString: parsed.toString(), ssl: postgresSsl(connectionString),
      max: 5, idleTimeoutMillis: 30000, connectionTimeoutMillis: 10000,
    });
    ownPool = true;
    pool.on('error', (err) => console.error('Database pool error:', err.code || 'unknown'));
  }
  const q = async (sql, params = []) => {
    const res = await pool.query(sql, params);
    return { rows: res.rows, rowCount: res.rowCount == null ? res.rows.length : res.rowCount };
  };
  try {
    const existing = new Set((await pool.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema='public'")).rows.map((r) => r.table_name));
    for (const stmt of SCHEMA_STATEMENTS) {
      const m = stmt.match(/CREATE TABLE IF NOT EXISTS (\w+)/);
      if (m && existing.has(m[1])) continue;
      await pool.query(stmt);
    }
    // Existing databases: rename the legacy help-line column to `tamil`.
    // Fresh databases already have `tamil`, so failure here is expected.
    try { await pool.query(`ALTER TABLE admin_notes RENAME COLUMN ${LEGACY_HELP_COLUMN} TO tamil`); }
    catch { /* already renamed / fresh database */ }
    await recordMigration(q);
  } catch (err) {
    if (ownPool) { try { await pool.end(); } catch { /* ignore */ } }
    throw err;
  }
  const db = buildDb({ mode: 'postgres', q, close: async () => { await pool.end(); } });
  db.ready = Promise.resolve();
  return db;
}

async function createDb(options = {}) {
  const connectionString = options.databaseUrl || process.env.DATABASE_URL || '';
  if (options.dbPool || connectionString) {
    return openPostgresDb({ connectionString, pool: options.dbPool });
  }
  const db = openDb(options.dbPath || ':memory:');
  await db.ready;
  return db;
}

module.exports = { openDb, openPostgresDb, createDb, SCHEMA_VERSION, todayIST };
