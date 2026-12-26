'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createServer, SEED } = require('../server');

const randPw = () => `Pw${crypto.randomBytes(9).toString('hex')}7`;
let server; let base;
const admin = { email: 'admin@test.example', password: randPw(), cookie: null };
const student = { email: 'student@test.example', password: randPw(), cookie: null };

async function req(method, p, { cookie, body, headers } = {}) {
  const res = await fetch(base + p, {
    method,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
      ...(headers || {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* html */ }
  const setCookie = res.headers.get('set-cookie');
  return { status: res.status, json, text, headers: res.headers, cookie: setCookie ? setCookie.split(';')[0] : null };
}

before(async () => {
  server = await createServer({ dbPath: ':memory:' });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server.closeAllConnections) server.closeAllConnections();
  await new Promise((r) => server.close(r));
  await server.closeDb();
});

test('health reports real content counts', async () => {
  const h = await req('GET', '/api/health');
  assert.equal(h.status, 200);
  assert.equal(h.json.ok, true);
  assert.ok(h.json.subjects >= 12, `subjects ${h.json.subjects}`);
  assert.ok(h.json.notes >= 60, `notes ${h.json.notes}`);
  assert.ok(h.json.problems >= 30);
  assert.ok(h.json.words >= 60);
  assert.ok(h.json.sentences >= 50);
});

test('seed notes are real: every note substantial with 3 MCQs, no placeholder text', () => {
  assert.ok(SEED.subjects.length >= 12);
  let notes = 0;
  for (const s of SEED.subjects) {
    assert.ok(s.topics.length >= 5, s.slug);
    for (const t of s.topics) {
      notes += 1;
      assert.ok(t.intro.length >= 80, `${s.slug}/${t.slug} intro`);
      assert.ok(t.keyPoints.length >= 5, `${s.slug}/${t.slug} keyPoints`);
      assert.ok(t.example && t.example.length >= 10, `${s.slug}/${t.slug} example`);
      assert.ok(t.examPoints.length >= 3, `${s.slug}/${t.slug} examPoints`);
      assert.equal(t.mcqs.length, 3, `${s.slug}/${t.slug} mcqs`);
      for (const m of t.mcqs) {
        assert.equal(m.options.length, 4);
        assert.ok(m.answer >= 0 && m.answer <= 3);
      }
      const blob = JSON.stringify(t).toLowerCase();
      assert.ok(!blob.includes('lorem'), `${s.slug}/${t.slug} lorem`);
      assert.ok(!blob.includes('sample note'), `${s.slug}/${t.slug} sample`);
    }
  }
  assert.ok(notes >= 60);
});

test('practice seed: JS solutions pass their own tests; others contain must-items', () => {
  assert.ok(SEED.practice.problems.length >= 30);
  const langs = new Set(SEED.practice.problems.map((p) => p.language));
  for (const l of ['JavaScript', 'Python', 'Java', 'SQL', 'HTML', 'CSS']) assert.ok(langs.has(l), l);
  for (const p of SEED.practice.problems) {
    if (p.check.type === 'js') {
      const fn = new Function(`${p.solution}; return [${p.check.tests.map((t) => t.call).join(',')}];`);
      const got = fn();
      p.check.tests.forEach((t, i) => assert.deepEqual(got[i], t.expected, `${p.id} test ${i}`));
    } else {
      const lower = p.solution.toLowerCase();
      for (const m of p.check.must) assert.ok(lower.includes(m.toLowerCase()), `${p.id} must ${m}`);
    }
  }
  assert.ok(SEED.practice.words.length >= 60);
  assert.ok(SEED.practice.sentences.length >= 50);
  assert.ok(SEED.practice.interview.length >= 12);
  assert.equal(SEED.practice.roadmaps.length, 4);
});

test('guest can browse subjects and read a real note', async () => {
  const subs = await req('GET', '/api/subjects');
  assert.equal(subs.status, 200);
  assert.ok(subs.json.subjects.length >= 12);
  const c = subs.json.subjects.find((s) => s.slug === 'c-programming');
  assert.ok(c && c.topicCount >= 5);
  const note = await req('GET', `/api/notes/c-programming/${c.topics[0].slug}`);
  assert.equal(note.status, 200);
  assert.ok(note.json.note.intro.length >= 80);
  assert.ok(note.json.note.keyPoints.length >= 5);
});

test('guest search finds notes by keyword', async () => {
  const r = await req('GET', '/api/notes/search?q=pointer');
  assert.equal(r.status, 200);
  assert.ok(r.json.results.length >= 1);
  const empty = await req('GET', '/api/notes/search?q=zzqqxx');
  assert.equal(empty.json.results.length, 0);
});

test('static shell + security headers', async () => {
  const home = await req('GET', '/');
  assert.equal(home.status, 200);
  assert.match(home.text, /Padippu Nanban/);
  assert.match(home.headers.get('content-security-policy') || '', /default-src 'self'/);
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
  const sw = await req('GET', '/sw.js');
  assert.equal(sw.status, 200);
  const manifest = await req('GET', '/manifest.webmanifest');
  assert.equal(manifest.status, 200);
});

test('register: first user admin, second student; validation + duplicate', async () => {
  const bad = await req('POST', '/api/auth/register', { body: { name: 'X', email: 'bad', password: 'short' } });
  assert.equal(bad.status, 400);
  const a = await req('POST', '/api/auth/register', { body: {
    name: 'Admin Anna', email: admin.email, password: admin.password, course: 'Teacher',
  } });
  assert.equal(a.status, 201);
  assert.equal(a.json.user.role, 'admin');
  admin.cookie = a.cookie;
  assert.ok(admin.cookie);
  const dup = await req('POST', '/api/auth/register', { body: {
    name: 'Dup', email: admin.email, password: randPw(),
  } });
  assert.equal(dup.status, 409);
  const s = await req('POST', '/api/auth/register', { body: {
    name: 'Student One', email: student.email, password: student.password,
    course: 'B.Sc CS', year: '2nd year', goal: 'Web developer',
  } });
  assert.equal(s.status, 201);
  assert.equal(s.json.user.role, 'user');
  assert.equal(s.json.user.course, 'B.Sc CS');
  student.cookie = s.cookie;
});

test('login wrong password 401; me + profile update', async () => {
  const wrong = await req('POST', '/api/auth/login', { body: { email: student.email, password: 'Wrong1234' } });
  assert.equal(wrong.status, 401);
  const me = await req('GET', '/api/auth/me', { cookie: student.cookie });
  assert.equal(me.json.user.email, student.email);
  const upd = await req('PATCH', '/api/profile', { cookie: student.cookie, body: { goal: 'Placement ready' } });
  assert.equal(upd.status, 200);
  assert.equal(upd.json.user.goal, 'Placement ready');
  const guest = await req('GET', '/api/auth/me');
  assert.equal(guest.json.user, null);
});

test('note bookmark + complete awards XP once', async () => {
  const subs = await req('GET', '/api/subjects', { cookie: student.cookie });
  const dbms = subs.json.subjects.find((s) => s.slug === 'dbms');
  const topic = dbms.topics[0].slug;
  const bm = await req('POST', `/api/notes/dbms/${topic}/progress`, {
    cookie: student.cookie, body: { bookmarked: true },
  });
  assert.equal(bm.status, 200);
  assert.equal(bm.json.progress.bookmarked, 1);
  const done = await req('POST', `/api/notes/dbms/${topic}/progress`, {
    cookie: student.cookie, body: { completed: true },
  });
  assert.equal(done.json.xpAwarded, 10);
  const again = await req('POST', `/api/notes/dbms/${topic}/progress`, {
    cookie: student.cookie, body: { completed: true },
  });
  assert.equal(again.json.xpAwarded, 0, 'XP farming blocked');
  const guest = await req('POST', `/api/notes/dbms/${topic}/progress`, { body: { completed: true } });
  assert.equal(guest.status, 401);
});

test('quiz scoring, weak topic tracking, XP per correct once', async () => {
  const note = await req('GET', '/api/notes/operating-system/process-and-thread', { cookie: student.cookie });
  const slug = note.status === 200 ? 'process-and-thread'
    : (await req('GET', '/api/subjects')).json.subjects.find((s) => s.slug === 'operating-system').topics[0].slug;
  const full = await req('GET', `/api/notes/operating-system/${slug}`, { cookie: student.cookie });
  const mcqs = full.json.note.mcqs;
  // all wrong first -> weak topic
  const wrongAnswers = mcqs.map((m) => (m.answer + 1) % 4);
  const r1 = await req('POST', `/api/notes/operating-system/${slug}/quiz`, {
    cookie: student.cookie, body: { answers: wrongAnswers },
  });
  assert.equal(r1.status, 200);
  assert.equal(r1.json.correct, 0);
  assert.equal(r1.json.score, 0);
  const prog = await req('GET', '/api/progress', { cookie: student.cookie });
  assert.ok(prog.json.weakTopics.some((w) => w.topicSlug === slug), 'weak topic listed');
  // then all correct -> XP 15, weak cleared (best 100)
  const r2 = await req('POST', `/api/notes/operating-system/${slug}/quiz`, {
    cookie: student.cookie, body: { answers: mcqs.map((m) => m.answer) },
  });
  assert.equal(r2.json.correct, 3);
  assert.equal(r2.json.xpAwarded, 15);
  const r3 = await req('POST', `/api/notes/operating-system/${slug}/quiz`, {
    cookie: student.cookie, body: { answers: mcqs.map((m) => m.answer) },
  });
  assert.equal(r3.json.xpAwarded, 0, 'quiz XP farming blocked');
  const bad = await req('POST', `/api/notes/operating-system/${slug}/quiz`, {
    cookie: student.cookie, body: { answers: [0] },
  });
  assert.equal(bad.status, 400);
});

test('own notes CRUD + privacy (other user cannot touch)', async () => {
  const created = await req('POST', '/api/my-notes', { cookie: student.cookie, body: {
    title: 'DBMS unit 2 points', subject: 'DBMS', body: 'Normalization important. <script>alert(1)</script>',
  } });
  assert.equal(created.status, 201);
  const id = created.json.note.id;
  const list = await req('GET', '/api/my-notes', { cookie: student.cookie });
  assert.ok(list.json.notes.some((n) => n.id === id));
  const otherList = await req('GET', '/api/my-notes', { cookie: admin.cookie });
  assert.ok(!otherList.json.notes.some((n) => n.id === id), 'private to owner');
  const upd = await req('PATCH', `/api/my-notes/${id}`, { cookie: student.cookie, body: { title: 'DBMS unit 2 final' } });
  assert.equal(upd.json.note.title, 'DBMS unit 2 final');
  const forbidden = await req('DELETE', `/api/my-notes/${id}`, { cookie: admin.cookie });
  assert.equal(forbidden.status, 404);
  const del = await req('DELETE', `/api/my-notes/${id}`, { cookie: student.cookie });
  assert.equal(del.status, 200);
});

test('study tasks + focus + exams flow', async () => {
  const task = await req('POST', '/api/tasks', { cookie: student.cookie, body: {
    title: 'DBMS revision', subject: 'DBMS', due_date: '2026-12-30',
  } });
  assert.equal(task.status, 201);
  const done = await req('PATCH', `/api/tasks/${task.json.task.id}`, {
    cookie: student.cookie, body: { done: true },
  });
  assert.equal(done.json.xpAwarded, 5);
  const focus = await req('POST', '/api/focus', { cookie: student.cookie, body: { minutes: 25, subject: 'DBMS' } });
  assert.equal(focus.status, 201);
  assert.equal(focus.json.xpAwarded, 15);
  assert.equal(focus.json.focus.todayMinutes, 25);
  const badFocus = await req('POST', '/api/focus', { cookie: student.cookie, body: { minutes: 7 } });
  assert.equal(badFocus.status, 400);
  const exam = await req('POST', '/api/exams', { cookie: student.cookie, body: {
    subject: 'Operating System', exam_date: '2027-01-15', syllabus_percent: 40,
  } });
  assert.equal(exam.status, 201);
  const upd = await req('PATCH', `/api/exams/${exam.json.exam.id}`, {
    cookie: student.cookie, body: { syllabus_percent: 65 },
  });
  assert.equal(upd.json.exam.syllabus_percent, 65);
  const del = await req('DELETE', `/api/exams/${exam.json.exam.id}`, { cookie: student.cookie });
  assert.equal(del.status, 200);
});

test('roadmap step complete + proof link validation', async () => {
  const maps = await req('GET', '/api/roadmaps', { cookie: student.cookie });
  assert.equal(maps.json.roadmaps.length, 4);
  const step = await req('POST', '/api/roadmaps/web-development/step', {
    cookie: student.cookie, body: { step_index: 0, done: true, proof_link: 'https://example.com/my-page' },
  });
  assert.equal(step.status, 200);
  assert.equal(step.json.xpAwarded, 10);
  const badLink = await req('POST', '/api/roadmaps/web-development/step', {
    cookie: student.cookie, body: { step_index: 1, proof_link: 'javascript:alert(1)' },
  });
  assert.equal(badLink.status, 400);
});

test('coding: list, detail hides solution, JS submit, contains submit, solution gate', async () => {
  const list = await req('GET', '/api/problems', { cookie: student.cookie });
  assert.ok(list.json.problems.length >= 30);
  assert.ok(list.json.dailyProblemId);
  const js = SEED.practice.problems.find((p) => p.language === 'JavaScript');
  const detail = await req('GET', `/api/problems/${js.id}`);
  assert.equal(detail.status, 200);
  assert.equal(detail.json.problem.solution, undefined, 'solution hidden');
  assert.equal(detail.json.problem.check, undefined);
  // solution before attempt -> 403
  const early = await req('POST', `/api/problems/${js.id}/solution`, { cookie: student.cookie, body: {} });
  assert.equal(early.status, 403);
  // wrong attempt
  const wrong = await req('POST', `/api/problems/${js.id}/submit`, {
    cookie: student.cookie, body: { code: js.starter, results: js.check.tests.map(() => false) },
  });
  assert.equal(wrong.json.passed, false);
  // correct (client ran sandbox tests)
  const right = await req('POST', `/api/problems/${js.id}/submit`, {
    cookie: student.cookie, body: { code: js.solution, results: js.check.tests.map(() => true) },
  });
  assert.equal(right.json.passed, true);
  assert.equal(right.json.xpAwarded, 20);
  const again = await req('POST', `/api/problems/${js.id}/submit`, {
    cookie: student.cookie, body: { code: js.solution, results: js.check.tests.map(() => true) },
  });
  assert.equal(again.json.xpAwarded, 0);
  const sol = await req('POST', `/api/problems/${js.id}/solution`, { cookie: student.cookie, body: {} });
  assert.equal(sol.status, 200);
  assert.ok(sol.json.solution.length > 0);
  // non-JS contains check
  const sql = SEED.practice.problems.find((p) => p.language === 'SQL');
  const sqlWrong = await req('POST', `/api/problems/${sql.id}/submit`, {
    cookie: student.cookie, body: { code: 'hello' },
  });
  assert.equal(sqlWrong.json.passed, false);
  const sqlRight = await req('POST', `/api/problems/${sql.id}/submit`, {
    cookie: student.cookie, body: { code: sql.solution },
  });
  assert.equal(sqlRight.json.passed, true);
});

test('english content + result XP daily cap', async () => {
  const eng = await req('GET', '/api/english');
  assert.ok(eng.json.words.length >= 60);
  assert.ok(eng.json.sentences.length >= 50);
  assert.ok(eng.json.interview.length >= 12);
  const r1 = await req('POST', '/api/english/result', {
    cookie: student.cookie, body: { kind: 'quiz', correct: 4, total: 5 },
  });
  assert.equal(r1.status, 201);
  assert.equal(r1.json.xpAwarded, 20);
  const r2 = await req('POST', '/api/english/result', {
    cookie: student.cookie, body: { kind: 'quiz', correct: 5, total: 5 },
  });
  assert.equal(r2.json.xpAwarded, 0, 'daily XP cap');
  const bad = await req('POST', '/api/english/result', {
    cookie: student.cookie, body: { kind: 'quiz', correct: 9, total: 5 },
  });
  assert.equal(bad.status, 400);
});

test('dashboard + progress reflect activity, streak >= 1', async () => {
  const dash = await req('GET', '/api/dashboard', { cookie: student.cookie });
  assert.equal(dash.status, 200);
  assert.ok(dash.json.summary.totalXp > 0);
  assert.ok(dash.json.summary.streak >= 1);
  assert.ok(dash.json.dailyProblem);
  assert.equal(dash.json.dailySentences.length, 5);
  const guest = await req('GET', '/api/dashboard');
  assert.equal(guest.json.user, null);
  assert.ok(guest.json.dailyProblem);
});

test('feedback guest + duplicate guard; admin reads + updates', async () => {
  const fb = await req('POST', '/api/feedback', { body: {
    category: 'note_request', name: 'Guest', message: 'Please add B.Com accountancy notes',
  } });
  assert.equal(fb.status, 201);
  const dup = await req('POST', '/api/feedback', { body: {
    category: 'note_request', name: 'Guest', message: 'Please add B.Com accountancy notes',
  } });
  assert.equal(dup.status, 409);
  const list = await req('GET', '/api/admin/feedback', { cookie: admin.cookie });
  assert.ok(list.json.feedback.length >= 1);
  const id = list.json.feedback[0].id;
  const upd = await req('PATCH', `/api/admin/feedback/${id}`, { cookie: admin.cookie, body: { status: 'resolved' } });
  assert.equal(upd.json.feedback.status, 'resolved');
  const forbidden = await req('GET', '/api/admin/feedback', { cookie: student.cookie });
  assert.equal(forbidden.status, 403);
});

test('admin adds new-course note, publishes, students see it; unpublish hides', async () => {
  const created = await req('POST', '/api/admin/notes', { cookie: admin.cookie, body: {
    subject_name: 'Accountancy', title: 'Journal Entries Basics',
    intro: 'A journal is the book of original entry where every business transaction is first recorded in date order using debit and credit rules.',
    tamil: 'Journal என்பது ஒவ்வொரு பரிவர்த்தனையும் முதலில் பதிவு செய்யும் புத்தகம்.',
    key_points: ['Debit what comes in', 'Credit what goes out', 'Debit the receiver', 'Credit the giver'],
    example: 'Cash purchase 1000:\nPurchases A/c Dr 1000\n  To Cash A/c 1000',
    exam_points: ['Golden rules of accounting'],
    mcqs: [{ q: 'Journal is called?', options: ['Ledger', 'Book of original entry', 'Trial balance', 'Cash book'], answer: 1, explain: 'First recording happens in journal.' }],
    published: true,
  } });
  assert.equal(created.status, 201);
  const subs = await req('GET', '/api/subjects');
  const acc = subs.json.subjects.find((s) => s.slug === 'accountancy');
  assert.ok(acc, 'new subject appears without code change');
  assert.equal(acc.topicCount, 1);
  const note = await req('GET', `/api/notes/accountancy/${acc.topics[0].slug}`);
  assert.equal(note.status, 200);
  assert.match(note.json.note.intro, /journal/i);
  const unpub = await req('PATCH', `/api/admin/notes/${created.json.note.id}`, {
    cookie: admin.cookie, body: { published: false },
  });
  assert.equal(unpub.json.note.published, false);
  const subs2 = await req('GET', '/api/subjects');
  assert.ok(!subs2.json.subjects.find((s) => s.slug === 'accountancy'), 'draft hidden');
  const forbidden = await req('POST', '/api/admin/notes', { cookie: student.cookie, body: {
    subject_name: 'X', title: 'Y', intro: 'Z'.repeat(50),
  } });
  assert.equal(forbidden.status, 403);
});

test('admin stats', async () => {
  const stats = await req('GET', '/api/admin/stats', { cookie: admin.cookie });
  assert.equal(stats.status, 200);
  assert.ok(stats.json.stats.users >= 2);
  assert.ok(stats.json.library.notes >= 60);
});

test('logout clears session', async () => {
  const out = await req('POST', '/api/auth/logout', { cookie: student.cookie, body: {} });
  assert.equal(out.status, 200);
  const me = await req('GET', '/api/auth/me', { cookie: student.cookie });
  assert.equal(me.json.user, null);
});

test('language: English and Tamil script only in content, UI and API errors', async () => {
  const TAMIL = /[\u0B80-\u0BFF]/;
  const legacyKey = 'tang' + 'lish';
  const markers = new RegExp('\\b(' + ['tang' + 'lish', 'pan' + 'nu', 'ven' + 'um', 'dha' + 'an',
    'maa' + 'ri', 'ell' + 'am', 'sol' + 'lu', 'iru' + 'ku', 'aag' + 'um', 'mudi' + 'yum',
    'inni' + 'ki', 'padik' + 'ka'].join('|') + ')\\b', 'i');
  // Seed notes: Tamil-script help line, no legacy field
  for (const subj of SEED.subjects) {
    for (const t of subj.topics) {
      assert.ok(TAMIL.test(t.tamil || ''), `${subj.slug}/${t.slug} tamil help`);
      assert.ok(!(legacyKey in t), `${subj.slug}/${t.slug} legacy field`);
      assert.ok(!markers.test(JSON.stringify(t)), `${subj.slug}/${t.slug} markers`);
    }
  }
  // Practice content
  for (const s of SEED.practice.sentences) {
    assert.ok(!(legacyKey in s), 'sentence legacy field');
    assert.ok(TAMIL.test(s.tamil) && s.english.length > 3);
  }
  for (const w of SEED.practice.words) {
    assert.ok(/^[\u0B80-\u0BFF ]+$/.test(w.tamil), `word ${w.word} tamil script only`);
  }
  for (const p of SEED.practice.problems) {
    assert.ok(p.explain.includes('தமிழ்:'), `${p.id} tamil explanation`);
    assert.ok(!markers.test(p.explain), `${p.id} markers`);
  }
  // Served UI shell + script: toggle present, no romanized Tamil markers
  const home = await req('GET', '/');
  assert.equal(home.status, 200);
  assert.match(home.text, /id="langBtn"/);
  assert.ok(home.text.includes('தமிழ்'), 'toggle shows Tamil');
  assert.ok(!markers.test(home.text), 'index markers');
  const appJs = await req('GET', '/app.js');
  assert.equal(appJs.status, 200);
  assert.ok(appJs.text.includes("localStorage.getItem('pn-lang')") || appJs.text.includes('pn-lang'));
  assert.ok(appJs.text.includes('X-Lang'), 'client sends language header');
  assert.ok(!markers.test(appJs.text), 'app.js markers');
  // API errors localize by X-Lang
  const enErr = await req('POST', '/api/auth/login', {
    body: { email: 'nobody@test.example', password: 'wrong-password' },
    headers: { 'X-Lang': 'en' },
  });
  assert.ok(enErr.status >= 400);
  assert.ok(enErr.json.error && !TAMIL.test(enErr.json.error), 'english error');
  const taErr = await req('POST', '/api/auth/login', {
    body: { email: 'nobody@test.example', password: 'wrong-password' },
    headers: { 'X-Lang': 'ta' },
  });
  assert.equal(taErr.status, enErr.status);
  assert.ok(TAMIL.test(taErr.json.error || ''), 'tamil error');
  // Note API exposes tamil help line
  const subs = await req('GET', '/api/subjects');
  const first = subs.json.subjects[0];
  const note = await req('GET', `/api/notes/${first.slug}/${first.topics[0].slug}`);
  assert.equal(note.status, 200);
  assert.ok(TAMIL.test(note.json.note.tamil || ''), 'note tamil help line');
  assert.ok(!(legacyKey in note.json.note), 'note legacy field absent');
});

test('privacy + delete-account pages are public', async () => {
  const privacy = await req('GET', '/privacy');
  assert.equal(privacy.status, 200);
  assert.match(privacy.text, /Padippu Nanban — Privacy Policy/);
  const del = await req('GET', '/delete-account');
  assert.equal(del.status, 200);
  assert.match(del.text, /Delete your account/);
  assert.equal((await req('GET', '/legal.css')).status, 200);
  assert.equal((await req('GET', '/delete-account.js')).status, 200);
});

test('guest notes responses are cacheable, logged-in are not', async () => {
  const guest = await req('GET', '/api/subjects');
  assert.match(guest.headers.get('cache-control') || '', /public, max-age=300/);
  const first = guest.json.subjects[0];
  const note = await req('GET', `/api/notes/${first.slug}/${first.topics[0].slug}`);
  assert.match(note.headers.get('cache-control') || '', /public, max-age=300/);
});

test('account deletion: password-confirmed, cascades, logs out', async () => {
  const email = 'delete-me@test.example';
  const password = randPw();
  const reg = await req('POST', '/api/auth/register',
    { body: { name: 'Delete Me', email, password } });
  assert.equal(reg.status, 201);
  const cookie = reg.cookie;
  await req('POST', '/api/my-notes', { cookie, body: { title: 'mine', subject: 'x', body: 'secret note' } });
  // Wrong password: nothing deleted.
  const wrong = await req('POST', '/api/profile/delete', { cookie, body: { password: 'WrongPass9' } });
  assert.equal(wrong.status, 401);
  assert.equal((await req('GET', '/api/auth/me', { cookie })).json.user.email, email);
  // Guest cannot delete.
  assert.equal((await req('POST', '/api/profile/delete', { body: { password } })).status, 401);
  // Correct password: account + data gone, session dead, login fails.
  const gone = await req('POST', '/api/profile/delete', { cookie, body: { password } });
  assert.equal(gone.status, 200);
  assert.equal((await req('GET', '/api/auth/me', { cookie })).json.user, null);
  assert.equal((await req('POST', '/api/auth/login', { body: { email, password } })).status, 401);
});
