'use strict';
// Backend — Padippu Nanban by CodeQor. Real notes for every learner:
// study + skills + coding practice + English. Guests can read notes;
// progress/XP/streak needs login. DATABASE_URL -> Neon Postgres, else SQLite.
// Admin: first registered user, or ADMIN_EMAIL register/login. No default
// password. Nothing publishes/deploys without Sreejith's approval.

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { createDb, todayIST } = require('./lib/db');
const auth = require('./lib/auth');

const PUBLIC_DIR = path.join(__dirname, 'public');
const STATIC_FILES = {
  '/': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/index.html': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/app.js': { file: 'app.js', type: 'text/javascript; charset=utf-8' },
  '/styles.css': { file: 'styles.css', type: 'text/css; charset=utf-8' },
  '/manifest.webmanifest': { file: 'manifest.webmanifest', type: 'application/manifest+json; charset=utf-8' },
  '/sw.js': { file: 'sw.js', type: 'text/javascript; charset=utf-8' },
  '/icon.svg': { file: 'icon.svg', type: 'image/svg+xml' },
  // Clean public legal routes (Play privacy + account-deletion URLs).
  '/privacy': { file: 'privacy.html', type: 'text/html; charset=utf-8' },
  '/privacy.html': { file: 'privacy.html', type: 'text/html; charset=utf-8' },
  '/delete-account': { file: 'delete-account.html', type: 'text/html; charset=utf-8' },
  '/delete-account.html': { file: 'delete-account.html', type: 'text/html; charset=utf-8' },
  '/delete-account.js': { file: 'delete-account.js', type: 'text/javascript; charset=utf-8' },
  '/legal.css': { file: 'legal.css', type: 'text/css; charset=utf-8' },
};
const MAX_BODY = 128 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// ---------- seed content (real notes; admin notes merge at runtime) ----------
function loadSeed() {
  const subjects = [];
  for (const f of ['notes-a', 'notes-b', 'notes-c', 'notes-d']) {
    try { subjects.push(...require(`./lib/${f}`)); } catch { /* file optional at boot */ }
  }
  let practice = { problems: [], words: [], sentences: [], interview: [], roadmaps: [] };
  try { practice = require('./lib/practice'); } catch { /* optional */ }
  return { subjects, practice };
}
const SEED = loadSeed();

function httpError(status, message) { return Object.assign(new Error(message), { status }); }
function bad(message) { throw httpError(400, message); }
// Language: frontend sends header 'X-Lang': 'en' | 'ta'. English is the
// default; 'ta' returns proper Tamil script. Brand names stay as they are.
function langOf(req) {
  return String((req && req.headers && req.headers['x-lang']) || '').trim().toLowerCase() === 'ta' ? 'ta' : 'en';
}
function msg(req, en, ta) { return langOf(req) === 'ta' ? ta : en; }
// Field labels may be a plain English string or an [english, tamil] pair.
function labelText(req, label) { return Array.isArray(label) ? msg(req, label[0], label[1]) : label; }
function sendJson(res, status, obj, extraHeaders = {}) {
  const body = JSON.stringify(obj)
    .replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store', ...extraHeaders,
  });
  res.end(body);
}
function setSecurityHeaders(res) {
  // frame-src 'self' blob: allows the sandboxed JS-practice iframe (srcdoc
  // with sandbox="allow-scripts", no same-origin access to the app).
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; " +
    "font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; " +
    "frame-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), camera=(), microphone=(self), payment=()');
}
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0; let tooLarge = false;
    req.on('data', (chunk) => { size += chunk.length; if (size > MAX_BODY) { tooLarge = true; return; } chunks.push(chunk); });
    req.on('end', () => {
      if (tooLarge) return reject(httpError(413, msg(req, 'Request is too large.', 'கோரிக்கை மிகவும் பெரியது.')));
      const text = Buffer.concat(chunks).toString('utf8').trim();
      if (!text) return resolve({});
      try {
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return reject(httpError(400, msg(req, 'Request must be a JSON object.', 'கோரிக்கை JSON பொருளாக இருக்க வேண்டும்.')));
        resolve(parsed);
      } catch { reject(httpError(400, msg(req, 'Invalid JSON. Please try again.', 'JSON சரியில்லை. மீண்டும் முயற்சிக்கவும்.'))); }
    });
    req.on('error', reject);
  });
}
function stringField(body, key, { req, required = false, min = 0, max = 500, label = key } = {}) {
  const name = labelText(req, label);
  const value = body[key];
  if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
    if (required) bad(msg(req, `${name} is required.`, `${name} கட்டாயம் தேவை.`));
    return value === undefined ? undefined : null;
  }
  if (typeof value !== 'string') bad(msg(req, `${name} must be text.`, `${name} உரையாக இருக்க வேண்டும்.`));
  const trimmed = value.trim();
  if (trimmed.length < min) bad(msg(req, `${name} is too short.`, `${name} மிகவும் குறுகியது.`));
  if (trimmed.length > max) {
    bad(msg(req, `${name} is too long (max ${max} characters).`,
      `${name} மிகவும் நீளமானது (அதிகபட்சம் ${max} எழுத்துகள்).`));
  }
  return trimmed;
}
function stringArrayField(body, key, { req, maxItems = 12, maxLen = 600, label = key } = {}) {
  const name = labelText(req, label);
  const value = body[key];
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length > maxItems) {
    bad(msg(req, `${name} list is invalid.`, `${name} பட்டியல் சரியில்லை.`));
  }
  return value.map((v) => {
    if (typeof v !== 'string' || v.trim().length > maxLen) {
      bad(msg(req, `${name} item is invalid.`, `${name} உருப்படி சரியில்லை.`));
    }
    return v.trim();
  }).filter(Boolean);
}
function dateField(req, body, key, label) {
  const name = labelText(req, label);
  const value = body[key];
  if (value === undefined) return undefined;
  if (value === null || value === '') return null;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    bad(msg(req, `${name} date is invalid (YYYY-MM-DD).`, `${name} தேதி சரியில்லை (YYYY-MM-DD).`));
  }
  const [y, m, d] = value.trim().split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    bad(msg(req, `${name} date is invalid.`, `${name} தேதி சரியில்லை.`));
  }
  return value.trim();
}
function validPassword(p) { return typeof p === 'string' && p.length >= 8 && p.length <= 128 && /\d/.test(p); }
function slugify(s) {
  return String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'subject';
}

// Merge seed subjects with admin-published notes (any course, no code change).
// Cached in memory for 5 minutes: the notes library is read by every
// student but changes rarely, so this keeps load off the free DB.
// Admin note create/update/delete clears the cache at once.
const subjectsCacheByDb = new WeakMap();
function clearSubjectsCache(db) { if (db) subjectsCacheByDb.delete(db); }
async function mergedSubjects(db) {
  const hit = subjectsCacheByDb.get(db);
  if (hit && Date.now() - hit.at < 5 * 60 * 1000) return hit.subjects;
  const merged = await buildMergedSubjects(db);
  subjectsCacheByDb.set(db, { at: Date.now(), subjects: merged });
  return merged;
}
async function buildMergedSubjects(db) {
  const subjects = SEED.subjects.map((s) => ({
    slug: s.slug, name: s.name, icon: s.icon || 'book', color: s.color || '#4f46e5',
    description: s.description || '',
    topics: s.topics.map((t) => ({ ...t, source: 'library' })),
  }));
  const adminNotes = await db.listAdminNotes({ publishedOnly: true });
  for (const n of adminNotes) {
    let subj = subjects.find((s) => s.slug === n.subject_slug);
    if (!subj) {
      subj = {
        slug: n.subject_slug, name: n.subject_name, icon: 'book', color: '#7c3aed',
        description: `${n.subject_name} notes`, topics: [],
      };
      subjects.push(subj);
    }
    subj.topics.push({
      slug: `admin-${n.id}`, title: n.title, intro: n.intro, tamil: n.tamil,
      keyPoints: n.key_points, example: n.example, examPoints: n.exam_points,
      mcqs: n.mcqs, source: 'teacher',
    });
  }
  return subjects;
}
function findNote(subjects, subjectSlug, topicSlug) {
  const subj = subjects.find((s) => s.slug === subjectSlug);
  if (!subj) return null;
  const topic = subj.topics.find((t) => t.slug === topicSlug);
  return topic ? { subject: subj, topic } : null;
}
function dailyIndex(len, salt = 0) {
  const day = Math.floor(Date.parse(`${todayIST()}T00:00:00Z`) / 86400e3);
  return len ? (day + salt) % len : 0;
}

const FEEDBACK_CATEGORIES = {
  problem: 'problem', bug: 'problem', idea: 'idea', suggestion: 'idea',
  note_request: 'note_request', notes: 'note_request', other: 'other',
};
function enumKey(v) { return typeof v === 'string' ? v.trim().toLowerCase().replace(/[\s-]+/g, '_') : ''; }

async function createServer(options = {}) {
  const databaseUrl = options.databaseUrl || process.env.DATABASE_URL || '';
  let dbPath = options.dbPath || process.env.DB_PATH || path.join(__dirname, 'data', 'app.db');
  if (dbPath !== ':memory:' && !path.isAbsolute(dbPath)) dbPath = path.join(__dirname, dbPath);
  if (!databaseUrl && !options.dbPool && dbPath !== ':memory:') fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = await createDb({ dbPath, databaseUrl, dbPool: options.dbPool });

  const rawDays = Number(options.sessionDays || process.env.SESSION_DAYS);
  const sessionDays = Number.isFinite(rawDays) && rawDays >= 1 ? Math.min(365, Math.floor(rawDays)) : 30;
  const cookieSecure = options.cookieSecure != null ? !!options.cookieSecure
    : (process.env.COOKIE_SECURE === 'true' || process.env.NODE_ENV === 'production');
  const adminEmail = String(options.adminEmail || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const limits = { auth: 30, write: 120, feedback: 20, ...(options.rateLimits || {}) };
  const buckets = new Map();
  function rateLimited(req, kind, limit) {
    const key = `${kind}:${req.socket.remoteAddress || 'unknown'}`;
    const nowMs = Date.now();
    let arr = (buckets.get(key) || []).filter((t) => nowMs - t < 60_000);
    if (arr.length >= limit) { buckets.set(key, arr); return true; }
    arr.push(nowMs); buckets.set(key, arr);
    if (buckets.size > 5000) buckets.clear();
    return false;
  }
  async function currentUser(req) {
    const token = auth.parseCookies(req)[auth.COOKIE_NAME];
    if (!token) return null;
    return db.getSessionUser(auth.hashToken(token));
  }
  async function startSession(userId) {
    const token = auth.newSessionToken();
    const expiresAt = new Date(Date.now() + sessionDays * 86400e3).toISOString();
    await db.createSession(userId, auth.hashToken(token), expiresAt);
    return { 'Set-Cookie': auth.sessionCookie(token, sessionDays * 86400, cookieSecure) };
  }
  function requireUser(req, user) { if (!user) throw httpError(401, msg(req, 'Please log in. Reading notes does not need login, but saving progress does.',
    'உள்நுழையவும். குறிப்புகளைப் படிக்க உள்நுழைவு தேவையில்லை, ஆனால் முன்னேற்றத்தைச் சேமிக்க உள்நுழைவு தேவை.')); }
  function requireAdmin(req, user) { requireUser(req, user); if (user.role !== 'admin') throw httpError(403, msg(req, 'Only an admin can view this page.', 'நிர்வாகி மட்டுமே இந்தப் பக்கத்தைப் பார்க்க முடியும்.')); }
  function writeLimit(req) {
    if (rateLimited(req, 'write', limits.write)) throw httpError(429, msg(req, 'Please wait a moment.', 'சிறிது நேரம் காத்திருக்கவும்.'));
  }

  const server = http.createServer(async (req, res) => {
    setSecurityHeaders(res);
    // GitHub Pages copy may read public (GET) data cross-origin. Writes and
    // login stay same-origin only (origin check + SameSite=Lax cookie below).
    if (req.headers.origin === 'https://sreejithsureshkumar7-sketch.github.io'
        && (req.method === 'GET' || req.method === 'OPTIONS')) {
      res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'X-Lang, Content-Type');
      res.setHeader('Vary', 'Origin');
      if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    }
    try {
      const url = new URL(req.url, 'http://localhost');
      const pathname = url.pathname;
      const method = req.method;
      if (method === 'GET' && STATIC_FILES[pathname]) {
        const { file, type } = STATIC_FILES[pathname];
        const body = fs.readFileSync(path.join(PUBLIC_DIR, file));
        res.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length,
          'Cache-Control': pathname === '/sw.js' ? 'no-cache' : 'public, max-age=300' });
        return res.end(body);
      }
      if (!pathname.startsWith('/api/')) return sendJson(res, 404, { error: msg(req, 'Page not found.', 'பக்கம் கிடைக்கவில்லை.') });
      if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(method) && req.headers.origin) {
        let originHost = '';
        try { originHost = new URL(req.headers.origin).host; } catch { /* invalid */ }
        if (originHost !== req.headers.host) throw httpError(403, msg(req, 'Invalid request.', 'கோரிக்கை சரியில்லை.'));
      }
      if (['POST', 'PATCH', 'PUT'].includes(method)
        && Number(req.headers['content-length'] || 0) > 0
        && !String(req.headers['content-type'] || '').includes('application/json')) {
        throw httpError(415, msg(req, 'Please send the request as JSON.', 'கோரிக்கையை JSON ஆக அனுப்பவும்.'));
      }
      const user = await currentUser(req);
      const body = (method === 'POST' || method === 'PATCH' || method === 'PUT') ? await readJsonBody(req) : {};
      const seg = pathname.split('/').filter(Boolean);

      // ----- guest -----
      if (method === 'GET' && pathname === '/api/health') {
        const subjects = await mergedSubjects(db);
        return sendJson(res, 200, {
          ok: true, app: 'Padippu Nanban by CodeQor', dbMode: db.mode,
          subjects: subjects.length,
          notes: subjects.reduce((n, s) => n + s.topics.length, 0),
          problems: SEED.practice.problems.length,
          words: SEED.practice.words.length,
          sentences: SEED.practice.sentences.length,
        });
      }

      // ----- auth -----
      if (method === 'POST' && pathname === '/api/auth/register') {
        if (rateLimited(req, 'auth', limits.auth)) throw httpError(429, msg(req, 'Too many attempts. Please wait 1 minute.', 'மிக அதிக முயற்சிகள். 1 நிமிடம் காத்திருக்கவும்.'));
        const name = stringField(body, 'name', { req, required: true, min: 2, max: 80, label: ['Name', 'பெயர்'] });
        const email = stringField(body, 'email', { req, required: true, max: 160, label: ['Email', 'மின்னஞ்சல்'] }).toLowerCase();
        if (!EMAIL_RE.test(email)) bad(msg(req, 'Email is invalid.', 'மின்னஞ்சல் சரியில்லை.'));
        if (!validPassword(body.password)) bad(msg(req, 'Password needs at least 8 characters and one number.',
          'கடவுச்சொல்லில் குறைந்தது 8 எழுத்துகளும் ஒரு எண்ணும் இருக்க வேண்டும்.'));
        const course = stringField(body, 'course', { req, max: 80, label: ['Course', 'பாடப்பிரிவு'] }) || '';
        const year = stringField(body, 'year', { req, max: 40, label: ['Year', 'ஆண்டு'] }) || '';
        const goal = stringField(body, 'goal', { req, max: 120, label: ['Goal', 'இலக்கு'] }) || '';
        if (await db.getUserByEmail(email)) throw httpError(409, msg(req, 'This email is already registered. Please log in.',
          'இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உள்நுழையவும்.'));
        const isFirst = (await db.countUsers()) === 0;
        const role = (isFirst || (adminEmail && email === adminEmail)) ? 'admin' : 'user';
        const created = await db.createUser({
          name, email, passwordHash: auth.hashPassword(body.password), role, course, year, goal,
        });
        return sendJson(res, 201, { user: created }, await startSession(created.id));
      }
      if (method === 'POST' && pathname === '/api/auth/login') {
        if (rateLimited(req, 'auth', limits.auth)) throw httpError(429, msg(req, 'Too many attempts. Please wait 1 minute.', 'மிக அதிக முயற்சிகள். 1 நிமிடம் காத்திருக்கவும்.'));
        const email = stringField(body, 'email', { req, required: true, max: 160, label: ['Email', 'மின்னஞ்சல்'] }).toLowerCase();
        if (typeof body.password !== 'string' || !body.password) bad(msg(req, 'Password is required.', 'கடவுச்சொல் கட்டாயம் தேவை.'));
        const row = await db.getUserByEmail(email);
        if (!row || !auth.verifyPassword(body.password, row.password_hash)) {
          throw httpError(401, msg(req, 'Email or password is incorrect.', 'மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.'));
        }
        let loggedIn = db.publicUser(row);
        if (adminEmail && email === adminEmail && loggedIn.role !== 'admin') {
          loggedIn = await db.setRole(loggedIn.id, 'admin');
        }
        return sendJson(res, 200, { user: loggedIn }, await startSession(loggedIn.id));
      }
      if (method === 'POST' && pathname === '/api/auth/logout') {
        const token = auth.parseCookies(req)[auth.COOKIE_NAME];
        if (token) await db.deleteSession(auth.hashToken(token));
        return sendJson(res, 200, { ok: true }, { 'Set-Cookie': auth.clearSessionCookie(cookieSecure) });
      }
      if (method === 'GET' && pathname === '/api/auth/me') {
        return sendJson(res, 200, { user: user ? db.publicUser(user) : null });
      }
      if (method === 'PATCH' && pathname === '/api/profile') {
        requireUser(req, user); writeLimit(req);
        const updated = await db.updateProfile(user.id, {
          name: stringField(body, 'name', { req, min: 2, max: 80, label: ['Name', 'பெயர்'] }),
          course: stringField(body, 'course', { req, max: 80, label: ['Course', 'பாடப்பிரிவு'] }),
          year: stringField(body, 'year', { req, max: 40, label: ['Year', 'ஆண்டு'] }),
          goal: stringField(body, 'goal', { req, max: 120, label: ['Goal', 'இலக்கு'] }),
        });
        return sendJson(res, 200, { user: updated });
      }

      // Password-confirmed self-serve deletion (in-app + /delete-account).
      if (method === 'POST' && pathname === '/api/profile/delete') {
        requireUser(req, user);
        if (rateLimited(req, 'auth', limits.auth)) throw httpError(429, msg(req, 'Too many attempts. Please wait 1 minute.', 'மிக அதிக முயற்சிகள். 1 நிமிடம் காத்திருக்கவும்.'));
        if (typeof body.password !== 'string' || !body.password) {
          bad(msg(req, 'Enter your password to delete your account.', 'கணக்கை நீக்க உங்கள் கடவுச்சொல்லை உள்ளிடவும்.'));
        }
        const row = await db.getUserByEmail(user.email);
        if (!row || !auth.verifyPassword(body.password, row.password_hash)) {
          throw httpError(401, msg(req, 'Password is not correct. Your account was not deleted.', 'கடவுச்சொல் சரியில்லை. உங்கள் கணக்கு நீக்கப்படவில்லை.'));
        }
        if (!(await db.deleteUserAccount(user.id, user.email))) {
          throw httpError(404, msg(req, 'Account not found.', 'கணக்கு கிடைக்கவில்லை.'));
        }
        return sendJson(res, 200, {
          ok: true,
          message: msg(req, 'Your account and its server data have been deleted.', 'உங்கள் கணக்கும் அதன் சேவையகத் தரவும் நீக்கப்பட்டுவிட்டன.'),
        }, { 'Set-Cookie': auth.clearSessionCookie(cookieSecure) });
      }

      // ----- notes library (guest read) -----
      if (method === 'GET' && pathname === '/api/subjects') {
        const subjects = await mergedSubjects(db);
        const progress = user ? await db.getNoteProgress(user.id) : [];
        const progMap = new Map(progress.map((p) => [p.note_key, p]));
        return sendJson(res, 200, {
          subjects: subjects.map((s) => ({
            slug: s.slug, name: s.name, icon: s.icon, color: s.color,
            description: s.description, topicCount: s.topics.length,
            completedCount: s.topics.filter((t) => progMap.get(`${s.slug}/${t.slug}`)?.completed).length,
            topics: s.topics.map((t) => ({
              slug: t.slug, title: t.title, source: t.source,
              bookmarked: !!progMap.get(`${s.slug}/${t.slug}`)?.bookmarked,
              completed: !!progMap.get(`${s.slug}/${t.slug}`)?.completed,
              bestScore: progMap.get(`${s.slug}/${t.slug}`)?.best_score ?? null,
            })),
          })),
        }, user ? {} : { 'Cache-Control': 'public, max-age=300' });
      }
      if (method === 'GET' && pathname === '/api/notes/search') {
        const qText = (url.searchParams.get('q') || '').trim().toLowerCase().slice(0, 80);
        if (!qText) return sendJson(res, 200, { results: [] });
        const subjects = await mergedSubjects(db);
        const results = [];
        for (const s of subjects) {
          for (const t of s.topics) {
            const hay = `${s.name} ${t.title} ${t.intro} ${(t.keyPoints || []).join(' ')}`.toLowerCase();
            if (hay.includes(qText)) {
              results.push({ subjectSlug: s.slug, subjectName: s.name, topicSlug: t.slug, title: t.title });
            }
            if (results.length >= 40) break;
          }
          if (results.length >= 40) break;
        }
        return sendJson(res, 200, { results });
      }
      if (method === 'GET' && seg[1] === 'notes' && seg[2] && seg[3] && !seg[4]) {
        const subjects = await mergedSubjects(db);
        const found = findNote(subjects, seg[2], seg[3]);
        if (!found) throw httpError(404, msg(req, 'Note not found.', 'குறிப்பு கிடைக்கவில்லை.'));
        let progress = null;
        if (user) {
          await db.upsertNoteProgress(user.id, `${seg[2]}/${seg[3]}`, { read: true });
          await db.touchActivity(user.id, 'note_read');
          const all = await db.getNoteProgress(user.id);
          progress = all.find((p) => p.note_key === `${seg[2]}/${seg[3]}`) || null;
        }
        return sendJson(res, 200, {
          subject: { slug: found.subject.slug, name: found.subject.name, color: found.subject.color },
          note: found.topic, progress,
        }, user ? {} : { 'Cache-Control': 'public, max-age=300' });
      }
      if (method === 'POST' && seg[1] === 'notes' && seg[2] && seg[3] && seg[4] === 'progress') {
        requireUser(req, user); writeLimit(req);
        const subjects = await mergedSubjects(db);
        if (!findNote(subjects, seg[2], seg[3])) throw httpError(404, msg(req, 'Note not found.', 'குறிப்பு கிடைக்கவில்லை.'));
        const key = `${seg[2]}/${seg[3]}`;
        const patch = {};
        if (typeof body.bookmarked === 'boolean') patch.bookmarked = body.bookmarked;
        if (typeof body.completed === 'boolean') patch.completed = body.completed;
        if (!Object.keys(patch).length) bad(msg(req, 'Send bookmarked or completed.', 'bookmarked அல்லது completed அனுப்பவும்.'));
        const next = await db.upsertNoteProgress(user.id, key, patch);
        let xpAwarded = 0;
        if (patch.completed) {
          xpAwarded = (await db.awardXp(user.id, { kind: 'note_complete', itemKey: `note:${key}`, xp: 10 })).awarded;
        }
        return sendJson(res, 200, { progress: next, xpAwarded });
      }
      if (method === 'POST' && seg[1] === 'notes' && seg[2] && seg[3] && seg[4] === 'quiz') {
        requireUser(req, user); writeLimit(req);
        const subjects = await mergedSubjects(db);
        const found = findNote(subjects, seg[2], seg[3]);
        if (!found) throw httpError(404, msg(req, 'Note not found.', 'குறிப்பு கிடைக்கவில்லை.'));
        const mcqs = found.topic.mcqs || [];
        if (!mcqs.length) bad(msg(req, 'This note has no quiz.', 'இந்தக் குறிப்புக்கு வினாடி வினா இல்லை.'));
        const answers = body.answers;
        if (!Array.isArray(answers) || answers.length !== mcqs.length
          || answers.some((a) => !Number.isInteger(a) || a < 0 || a > 3)) {
          bad(msg(req, 'Please select an answer for every question.', 'ஒவ்வொரு கேள்விக்கும் பதிலைத் தேர்ந்தெடுக்கவும்.'));
        }
        let correct = 0;
        const review = mcqs.map((m, i) => {
          const ok = answers[i] === m.answer;
          if (ok) correct += 1;
          return { correct: ok, answer: m.answer, explain: m.explain || '' };
        });
        const score = Math.round((correct / mcqs.length) * 100);
        const key = `${seg[2]}/${seg[3]}`;
        await db.upsertNoteProgress(user.id, key, { attempt: true, bestScore: score });
        // XP per correct answer, only for the best score so far (no farming):
        // item keys per question index pay once ever.
        let xpAwarded = 0;
        for (let i = 0; i < mcqs.length; i++) {
          if (review[i].correct) {
            xpAwarded += (await db.awardXp(user.id, {
              kind: 'quiz', itemKey: `quiz:${key}:${i}`, xp: 5,
            })).awarded;
          }
        }
        return sendJson(res, 200, { correct, total: mcqs.length, score, review, xpAwarded });
      }

      // ----- own private notes -----
      if (pathname === '/api/my-notes' && method === 'GET') {
        requireUser(req, user);
        return sendJson(res, 200, { notes: await db.listOwnNotes(user.id) });
      }
      if (pathname === '/api/my-notes' && method === 'POST') {
        requireUser(req, user); writeLimit(req);
        if ((await db.listOwnNotes(user.id)).length >= 200) bad(msg(req, 'You can keep at most 200 of your own notes.',
          'உங்கள் சொந்தக் குறிப்புகளில் அதிகபட்சம் 200 மட்டுமே வைத்திருக்க முடியும்.'));
        const note = await db.createOwnNote(user.id, {
          title: stringField(body, 'title', { req, required: true, max: 160, label: ['Title', 'தலைப்பு'] }),
          subject: stringField(body, 'subject', { req, max: 80, label: ['Subject', 'பாடம்'] }) || '',
          body: stringField(body, 'body', { req, required: true, max: 20000, label: ['Note', 'குறிப்பு'] }),
        });
        return sendJson(res, 201, { note });
      }
      if (seg[1] === 'my-notes' && seg[2] && method === 'PATCH') {
        requireUser(req, user); writeLimit(req);
        const note = await db.updateOwnNote(user.id, seg[2], {
          title: stringField(body, 'title', { req, max: 160, label: ['Title', 'தலைப்பு'] }),
          subject: stringField(body, 'subject', { req, max: 80, label: ['Subject', 'பாடம்'] }),
          body: stringField(body, 'body', { req, max: 20000, label: ['Note', 'குறிப்பு'] }),
        });
        if (!note) throw httpError(404, msg(req, 'Note not found.', 'குறிப்பு கிடைக்கவில்லை.'));
        return sendJson(res, 200, { note });
      }
      if (seg[1] === 'my-notes' && seg[2] && method === 'DELETE') {
        requireUser(req, user);
        if (!(await db.deleteOwnNote(user.id, seg[2]))) throw httpError(404, msg(req, 'Note not found.', 'குறிப்பு கிடைக்கவில்லை.'));
        return sendJson(res, 200, { ok: true });
      }

      // ----- dashboard / progress -----
      if (method === 'GET' && pathname === '/api/dashboard') {
        const problems = SEED.practice.problems;
        const dailyProblem = problems[dailyIndex(problems.length)] || null;
        const sentences = SEED.practice.sentences;
        const dailySentences = sentences.length
          ? Array.from({ length: Math.min(5, sentences.length) },
            (_, i) => sentences[(dailyIndex(sentences.length) + i) % sentences.length])
          : [];
        const words = SEED.practice.words;
        const dailyWords = words.length
          ? Array.from({ length: Math.min(5, words.length) },
            (_, i) => words[(dailyIndex(words.length, 3) + i) % words.length])
          : [];
        if (!user) {
          return sendJson(res, 200, { user: null, dailyProblem, dailySentences, dailyWords });
        }
        const [summary, tasks, exams, weak, noteProgress, focus, coding, english] = await Promise.all([
          db.progressSummary(user.id), db.listTasks(user.id), db.listExams(user.id),
          db.weakTopics(user.id), db.getNoteProgress(user.id), db.focusSummary(user.id),
          db.codingProgress(user.id), db.englishSummary(user.id),
        ]);
        const subjects = await mergedSubjects(db);
        const titleOf = (key) => {
          const [ss, ts] = key.split('/');
          const found = findNote(subjects, ss, ts);
          return found ? { subjectSlug: ss, topicSlug: ts, title: found.topic.title, subjectName: found.subject.name } : null;
        };
        const lastRead = noteProgress.filter((p) => p.last_read_at)
          .sort((a, b) => String(b.last_read_at).localeCompare(String(a.last_read_at)))[0];
        return sendJson(res, 200, {
          user: db.publicUser(user), summary, focus,
          tasks: tasks.filter((t) => !t.done).slice(0, 6),
          exams: exams.slice(0, 4),
          weakTopics: weak.map((w) => ({ ...w, ...titleOf(w.note_key) })).filter((w) => w.title),
          continueLearning: lastRead ? titleOf(lastRead.note_key) : null,
          notesCompleted: noteProgress.filter((p) => p.completed).length,
          notesTotal: subjects.reduce((n, s) => n + s.topics.length, 0),
          codingSolved: coding.filter((c) => c.solved).length,
          codingTotal: problems.length, english,
          dailyProblem, dailySentences, dailyWords,
        });
      }
      if (method === 'GET' && pathname === '/api/progress') {
        requireUser(req, user);
        const [summary, weak, coding, english, focus, noteProgress] = await Promise.all([
          db.progressSummary(user.id), db.weakTopics(user.id, 15),
          db.codingProgress(user.id), db.englishSummary(user.id),
          db.focusSummary(user.id), db.getNoteProgress(user.id),
        ]);
        const subjects = await mergedSubjects(db);
        return sendJson(res, 200, {
          summary, focus, english,
          weakTopics: weak.map((w) => {
            const [ss, ts] = w.note_key.split('/');
            const found = findNote(subjects, ss, ts);
            return { ...w, subjectSlug: ss, topicSlug: ts, title: found ? found.topic.title : w.note_key, subjectName: found ? found.subject.name : '' };
          }),
          notesCompleted: noteProgress.filter((p) => p.completed).length,
          notesTotal: subjects.reduce((n, s) => n + s.topics.length, 0),
          codingSolved: coding.filter((c) => c.solved).length,
          codingTotal: SEED.practice.problems.length,
        });
      }

      // ----- study tasks / focus / exams -----
      if (pathname === '/api/tasks' && method === 'GET') {
        requireUser(req, user);
        return sendJson(res, 200, { tasks: await db.listTasks(user.id) });
      }
      if (pathname === '/api/tasks' && method === 'POST') {
        requireUser(req, user); writeLimit(req);
        const task = await db.createTask(user.id, {
          title: stringField(body, 'title', { req, required: true, max: 160, label: ['Task', 'பணி'] }),
          subject: stringField(body, 'subject', { req, max: 80, label: ['Subject', 'பாடம்'] }) || '',
          dueDate: dateField(req, body, 'due_date', ['Due', 'கடைசி']) || null,
        });
        return sendJson(res, 201, { task });
      }
      if (seg[1] === 'tasks' && seg[2] && method === 'PATCH') {
        requireUser(req, user); writeLimit(req);
        const task = await db.updateTask(user.id, seg[2], {
          title: stringField(body, 'title', { req, max: 160, label: ['Task', 'பணி'] }),
          subject: stringField(body, 'subject', { req, max: 80, label: ['Subject', 'பாடம்'] }),
          dueDate: dateField(req, body, 'due_date', ['Due', 'கடைசி']),
          done: typeof body.done === 'boolean' ? body.done : undefined,
        });
        if (!task) throw httpError(404, msg(req, 'Task not found.', 'பணி கிடைக்கவில்லை.'));
        let xpAwarded = 0;
        if (task.done) {
          xpAwarded = (await db.awardXp(user.id, { kind: 'task', itemKey: `task:${task.id}`, xp: 5 })).awarded;
        }
        return sendJson(res, 200, { task, xpAwarded });
      }
      if (seg[1] === 'tasks' && seg[2] && method === 'DELETE') {
        requireUser(req, user);
        if (!(await db.deleteTask(user.id, seg[2]))) throw httpError(404, msg(req, 'Task not found.', 'பணி கிடைக்கவில்லை.'));
        return sendJson(res, 200, { ok: true });
      }
      if (pathname === '/api/focus' && method === 'POST') {
        requireUser(req, user); writeLimit(req);
        const minutes = Number(body.minutes);
        if (![5, 10, 15, 25, 50].includes(minutes)) bad(msg(req, 'Select focus minutes: 5/10/15/25/50.', 'கவன நிமிடங்களைத் தேர்ந்தெடுக்கவும்: 5/10/15/25/50.'));
        const session = await db.logFocus(user.id, {
          minutes, subject: stringField(body, 'subject', { req, max: 80, label: ['Subject', 'பாடம்'] }) || '',
        });
        const xpAwarded = (await db.awardXp(user.id, {
          kind: 'focus', itemKey: `focus:${session.id}`, xp: minutes >= 25 ? 15 : 5,
        })).awarded;
        return sendJson(res, 201, { session, xpAwarded, focus: await db.focusSummary(user.id) });
      }
      if (pathname === '/api/exams' && method === 'GET') {
        requireUser(req, user);
        return sendJson(res, 200, { exams: await db.listExams(user.id) });
      }
      if (pathname === '/api/exams' && method === 'POST') {
        requireUser(req, user); writeLimit(req);
        const pct = Number(body.syllabus_percent || 0);
        if (!Number.isInteger(pct) || pct < 0 || pct > 100) bad(msg(req, 'Syllabus % must be 0-100.', 'பாடத்திட்ட % 0-100 ஆக இருக்க வேண்டும்.'));
        const exam = await db.createExam(user.id, {
          subject: stringField(body, 'subject', { req, required: true, max: 80, label: ['Subject', 'பாடம்'] }),
          examDate: dateField(req, body, 'exam_date', ['Exam', 'தேர்வு']) || bad(msg(req, 'Exam date is required.', 'தேர்வுத் தேதி கட்டாயம் தேவை.')),
          syllabusPercent: pct,
        });
        return sendJson(res, 201, { exam });
      }
      if (seg[1] === 'exams' && seg[2] && method === 'PATCH') {
        requireUser(req, user); writeLimit(req);
        let pct;
        if (body.syllabus_percent !== undefined) {
          pct = Number(body.syllabus_percent);
          if (!Number.isInteger(pct) || pct < 0 || pct > 100) bad(msg(req, 'Syllabus % must be 0-100.', 'பாடத்திட்ட % 0-100 ஆக இருக்க வேண்டும்.'));
        }
        const exam = await db.updateExam(user.id, seg[2], {
          subject: stringField(body, 'subject', { req, max: 80, label: ['Subject', 'பாடம்'] }),
          examDate: dateField(req, body, 'exam_date', ['Exam', 'தேர்வு']),
          syllabusPercent: pct,
        });
        if (!exam) throw httpError(404, msg(req, 'Exam not found.', 'தேர்வு கிடைக்கவில்லை.'));
        return sendJson(res, 200, { exam });
      }
      if (seg[1] === 'exams' && seg[2] && method === 'DELETE') {
        requireUser(req, user);
        if (!(await db.deleteExam(user.id, seg[2]))) throw httpError(404, msg(req, 'Exam not found.', 'தேர்வு கிடைக்கவில்லை.'));
        return sendJson(res, 200, { ok: true });
      }

      // ----- roadmaps -----
      if (method === 'GET' && pathname === '/api/roadmaps') {
        const progress = user ? await db.getRoadmapProgress(user.id) : [];
        return sendJson(res, 200, { roadmaps: SEED.practice.roadmaps, progress });
      }
      if (method === 'POST' && seg[1] === 'roadmaps' && seg[2] && seg[3] === 'step') {
        requireUser(req, user); writeLimit(req);
        const track = SEED.practice.roadmaps.find((r) => r.slug === seg[2]);
        if (!track) throw httpError(404, msg(req, 'Roadmap not found.', 'கற்றல் பாதை கிடைக்கவில்லை.'));
        const stepIndex = Number(body.step_index);
        if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= track.steps.length) bad(msg(req, 'Step is invalid.', 'படி சரியில்லை.'));
        const proofLink = stringField(body, 'proof_link', { req, max: 300, label: ['Proof link', 'சான்று இணைப்பு'] });
        if (proofLink && !/^https?:\/\//i.test(proofLink)) bad(msg(req, 'Proof link must start with https://.', 'சான்று இணைப்பு https:// இல் தொடங்க வேண்டும்.'));
        const step = await db.setRoadmapStep(user.id, seg[2], stepIndex, {
          done: typeof body.done === 'boolean' ? body.done : undefined,
          proofLink: proofLink === undefined ? undefined : (proofLink || ''),
        });
        let xpAwarded = 0;
        if (step.done) {
          xpAwarded = (await db.awardXp(user.id, {
            kind: 'roadmap', itemKey: `roadmap:${seg[2]}:${stepIndex}`, xp: 10,
          })).awarded;
        }
        return sendJson(res, 200, { step, xpAwarded });
      }

      // ----- coding -----
      if (method === 'GET' && pathname === '/api/problems') {
        const progress = user ? await db.codingProgress(user.id) : [];
        const progMap = new Map(progress.map((p) => [p.problem_id, p]));
        const daily = SEED.practice.problems[dailyIndex(SEED.practice.problems.length)];
        return sendJson(res, 200, {
          dailyProblemId: daily ? daily.id : null,
          problems: SEED.practice.problems.map((p) => ({
            id: p.id, language: p.language, difficulty: p.difficulty, title: p.title,
            solved: !!progMap.get(p.id)?.solved, attempts: progMap.get(p.id)?.attempts || 0,
          })),
        });
      }
      if (method === 'GET' && seg[1] === 'problems' && seg[2] && !seg[3]) {
        const p = SEED.practice.problems.find((x) => x.id === seg[2]);
        if (!p) throw httpError(404, msg(req, 'Problem not found.', 'சிக்கல் கிடைக்கவில்லை.'));
        // Solution + check answers stay server-side until submit/reveal.
        const { solution, check, ...publicProblem } = p;
        return sendJson(res, 200, {
          problem: {
            ...publicProblem,
            checkType: check ? check.type : 'contains',
            tests: check && check.type === 'js' ? check.tests : undefined,
          },
        });
      }
      if (method === 'POST' && seg[1] === 'problems' && seg[2] && seg[3] === 'submit') {
        requireUser(req, user); writeLimit(req);
        const p = SEED.practice.problems.find((x) => x.id === seg[2]);
        if (!p) throw httpError(404, msg(req, 'Problem not found.', 'சிக்கல் கிடைக்கவில்லை.'));
        const code = stringField(body, 'code', { req, required: true, max: 20000, label: ['Code', 'குறியீடு'] });
        let passed;
        if (p.check && p.check.type === 'js') {
          // JS runs ONLY in the student's browser sandbox; client reports
          // per-test results, server records them. No server code execution.
          const results = body.results;
          if (!Array.isArray(results) || results.length !== p.check.tests.length
            || results.some((r) => typeof r !== 'boolean')) {
            bad(msg(req, 'Run it and send the test results.', 'இயக்கிச் சோதனை முடிவுகளை அனுப்பவும்.'));
          }
          passed = results.every(Boolean);
        } else {
          const must = (p.check && p.check.must) || [];
          const lower = code.toLowerCase();
          passed = must.length > 0 && must.every((m) => lower.includes(String(m).toLowerCase()));
        }
        await db.saveSubmission(user.id, { problemId: p.id, language: p.language, code, passed });
        let xpAwarded = 0;
        if (passed) {
          xpAwarded = (await db.awardXp(user.id, { kind: 'coding', itemKey: `coding:${p.id}`, xp: 20 })).awarded;
        } else {
          await db.touchActivity(user.id, 'coding_attempt');
        }
        return sendJson(res, 200, {
          passed, xpAwarded,
          message: passed
            ? msg(req, 'Great! Correct solution. XP earned.', 'அருமை! சரியான தீர்வு. XP கிடைத்தது.')
            : msg(req, 'Not correct yet. Check the hint and try again.',
              'இன்னும் சரியில்லை. குறிப்பைப் பார்த்து மீண்டும் முயற்சிக்கவும்.'),
          explain: passed ? p.explain : undefined,
        });
      }
      if (method === 'POST' && seg[1] === 'problems' && seg[2] && seg[3] === 'solution') {
        requireUser(req, user);
        const p = SEED.practice.problems.find((x) => x.id === seg[2]);
        if (!p) throw httpError(404, msg(req, 'Problem not found.', 'சிக்கல் கிடைக்கவில்லை.'));
        const progress = await db.codingProgress(user.id);
        const attempted = progress.some((x) => x.problem_id === p.id && x.attempts > 0);
        if (!attempted) throw httpError(403, msg(req, 'Try once first, then you can view the solution.',
          'முதலில் ஒரு முறை முயற்சிக்கவும், பிறகு தீர்வைப் பார்க்கலாம்.'));
        return sendJson(res, 200, { solution: p.solution, explain: p.explain });
      }

      // ----- English -----
      if (method === 'GET' && pathname === '/api/english') {
        return sendJson(res, 200, {
          words: SEED.practice.words, sentences: SEED.practice.sentences,
          interview: SEED.practice.interview,
          summary: user ? await db.englishSummary(user.id) : {},
        });
      }
      if (method === 'POST' && pathname === '/api/english/result') {
        requireUser(req, user); writeLimit(req);
        const kind = enumKey(body.kind);
        if (!['words', 'sentences', 'interview', 'quiz', 'speaking'].includes(kind)) bad(msg(req, 'Kind is invalid.', 'வகை சரியில்லை.'));
        const correct = Number(body.correct); const total = Number(body.total);
        if (!Number.isInteger(correct) || !Number.isInteger(total)
          || total < 1 || total > 100 || correct < 0 || correct > total) bad(msg(req, 'Score is invalid.', 'மதிப்பெண் சரியில்லை.'));
        const itemKey = stringField(body, 'item_key', { req, max: 120, label: ['Item', 'உருப்படி'] }) || '';
        await db.saveEnglishResult(user.id, { kind, itemKey, correct, total });
        // Daily-capped XP: one award per kind per day, scaled by correct.
        const xpAwarded = (await db.awardXp(user.id, {
          kind: 'english', itemKey: `english:${kind}:${todayIST()}`, xp: Math.min(25, correct * 5),
        })).awarded;
        return sendJson(res, 201, { ok: true, xpAwarded, summary: await db.englishSummary(user.id) });
      }

      // ----- feedback (guest allowed) -----
      if (method === 'POST' && pathname === '/api/feedback') {
        if (rateLimited(req, 'feedback', limits.feedback)) {
          throw httpError(429, msg(req, 'Too much feedback sent. Please wait 1 minute.',
            'அதிகமான கருத்துகள் அனுப்பப்பட்டன. 1 நிமிடம் காத்திருக்கவும்.'));
        }
        if (typeof body.website === 'string' && body.website.trim() !== '') bad(msg(req, 'Invalid request.', 'கோரிக்கை சரியில்லை.'));
        const category = FEEDBACK_CATEGORIES[enumKey(body.category)];
        if (!category) bad(msg(req, 'Select a feedback category (problem / idea / note_request / other).',
          'கருத்து வகையைத் தேர்ந்தெடுக்கவும் (problem / idea / note_request / other).'));
        const message = stringField(body, 'message', { req, required: true, min: 3, max: 1000, label: ['Message', 'செய்தி'] });
        const name = stringField(body, 'name', { req, max: 80, label: ['Name', 'பெயர்'] }) || (user ? user.name : '');
        const contact = stringField(body, 'contact', { req, max: 120, label: ['Contact', 'தொடர்பு'] }) || '';
        if (await db.findRecentDuplicateFeedback({ category, message, contact })) {
          throw httpError(409, msg(req, 'This feedback was already received. Thank you.',
            'இந்தக் கருத்து ஏற்கனவே வந்துவிட்டது. நன்றி.'));
        }
        const feedback = await db.createFeedback({ category, name, contact, message });
        return sendJson(res, 201, { feedback, message: msg(req, 'Feedback received. Thank you.', 'கருத்து வந்துவிட்டது. நன்றி.') });
      }

      // ----- admin -----
      if (method === 'GET' && pathname === '/api/admin/stats') {
        requireAdmin(req, user);
        const subjects = await mergedSubjects(db);
        return sendJson(res, 200, {
          stats: await db.adminStats(),
          library: {
            subjects: subjects.length,
            notes: subjects.reduce((n, s) => n + s.topics.length, 0),
            problems: SEED.practice.problems.length,
            words: SEED.practice.words.length,
            sentences: SEED.practice.sentences.length,
          },
        });
      }
      if (method === 'GET' && pathname === '/api/admin/notes') {
        requireAdmin(req, user);
        return sendJson(res, 200, { notes: await db.listAdminNotes() });
      }
      if (method === 'POST' && pathname === '/api/admin/notes') {
        requireAdmin(req, user); writeLimit(req);
        const subjectName = stringField(body, 'subject_name', { req, required: true, max: 80, label: ['Subject', 'பாடம்'] });
        const note = await db.createAdminNote({
          subjectSlug: slugify(stringField(body, 'subject_slug', { req, max: 60, label: ['Subject slug', 'பாட அடையாளப் பெயர்'] }) || subjectName),
          subjectName,
          title: stringField(body, 'title', { req, required: true, max: 160, label: ['Title', 'தலைப்பு'] }),
          intro: stringField(body, 'intro', { req, required: true, max: 4000, label: ['Intro', 'அறிமுகம்'] }),
          tamil: stringField(body, 'tamil', { req, max: 1000, label: ['Tamil help line', 'தமிழ் உதவி வரி'] }) || '',
          keyPoints: stringArrayField(body, 'key_points', { req, label: ['Key points', 'முக்கிய குறிப்புகள்'] }) || [],
          example: stringField(body, 'example', { req, max: 4000, label: ['Example', 'எடுத்துக்காட்டு'] }) || '',
          examPoints: stringArrayField(body, 'exam_points', { req, label: ['Exam points', 'தேர்வுக் குறிப்புகள்'] }) || [],
          mcqs: Array.isArray(body.mcqs) ? body.mcqs.slice(0, 10).map((m) => {
            if (!m || typeof m.q !== 'string' || !Array.isArray(m.options) || m.options.length !== 4
              || !Number.isInteger(m.answer) || m.answer < 0 || m.answer > 3) bad(msg(req, 'MCQ format is invalid.', 'MCQ வடிவம் சரியில்லை.'));
            return {
              q: m.q.slice(0, 500), options: m.options.map((o) => String(o).slice(0, 200)),
              answer: m.answer, explain: String(m.explain || '').slice(0, 500),
            };
          }) : [],
          published: body.published === true,
        });
        clearSubjectsCache(db);
        return sendJson(res, 201, { note });
      }
      if (seg[1] === 'admin' && seg[2] === 'notes' && seg[3] && method === 'PATCH') {
        requireAdmin(req, user); writeLimit(req);
        const note = await db.updateAdminNote(seg[3], {
          subjectName: stringField(body, 'subject_name', { req, max: 80, label: ['Subject', 'பாடம்'] }),
          subjectSlug: body.subject_slug ? slugify(String(body.subject_slug)) : undefined,
          title: stringField(body, 'title', { req, max: 160, label: ['Title', 'தலைப்பு'] }),
          intro: stringField(body, 'intro', { req, max: 4000, label: ['Intro', 'அறிமுகம்'] }),
          tamil: stringField(body, 'tamil', { req, max: 1000, label: ['Tamil help line', 'தமிழ் உதவி வரி'] }),
          keyPoints: stringArrayField(body, 'key_points', { req, label: ['Key points', 'முக்கிய குறிப்புகள்'] }),
          example: stringField(body, 'example', { req, max: 4000, label: ['Example', 'எடுத்துக்காட்டு'] }),
          examPoints: stringArrayField(body, 'exam_points', { req, label: ['Exam points', 'தேர்வுக் குறிப்புகள்'] }),
          published: typeof body.published === 'boolean' ? body.published : undefined,
        });
        if (!note) throw httpError(404, msg(req, 'Note not found.', 'குறிப்பு கிடைக்கவில்லை.'));
        clearSubjectsCache(db);
        return sendJson(res, 200, { note });
      }
      if (seg[1] === 'admin' && seg[2] === 'notes' && seg[3] && method === 'DELETE') {
        requireAdmin(req, user);
        if (!(await db.deleteAdminNote(seg[3]))) throw httpError(404, msg(req, 'Note not found.', 'குறிப்பு கிடைக்கவில்லை.'));
        clearSubjectsCache(db);
        return sendJson(res, 200, { ok: true });
      }
      if (method === 'GET' && pathname === '/api/admin/feedback') {
        requireAdmin(req, user);
        const status = url.searchParams.get('status') || 'all';
        if (!['new', 'read', 'resolved', 'dismissed', 'all'].includes(status)) bad(msg(req, 'Status is invalid.', 'நிலை சரியில்லை.'));
        return sendJson(res, 200, { feedback: await db.listFeedback({ status }) });
      }
      if (seg[1] === 'admin' && seg[2] === 'feedback' && seg[3] && method === 'PATCH') {
        requireAdmin(req, user);
        const status = { new: 'new', read: 'read', resolved: 'resolved', dismissed: 'dismissed' }[enumKey(body.status)];
        if (!status) bad(msg(req, 'Status is invalid (new / read / resolved / dismissed).',
          'நிலை சரியில்லை (new / read / resolved / dismissed).'));
        const feedback = await db.updateFeedbackStatus(seg[3], status);
        if (!feedback) throw httpError(404, msg(req, 'Feedback not found.', 'கருத்து கிடைக்கவில்லை.'));
        return sendJson(res, 200, { ok: true, feedback });
      }

      return sendJson(res, 404, { error: msg(req, 'API route not found.', 'API வழி கிடைக்கவில்லை.') });
    } catch (err) {
      const status = err && err.status ? err.status : 500;
      if (status >= 500) console.error('Server error:', err && err.message);
      return sendJson(res, status, {
        error: status >= 500
          ? msg(req, 'Server problem. Please try again.', 'சேவையகச் சிக்கல். மீண்டும் முயற்சிக்கவும்.')
          : err.message,
      });
    }
  });

  server.db = db;
  server.closeDb = async () => { await db.close(); };
  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 4176;
  const host = process.env.HOST || '127.0.0.1';
  createServer().then((server) => {
    server.listen(port, host, () => {
      console.log(`Padippu Nanban by CodeQor: http://${host}:${port} (db: ${server.db.mode})`);
    });
  }).catch((err) => { console.error('Start problem:', err.message); process.exit(1); });
}

module.exports = { createServer, SEED, slugify, dailyIndex };
