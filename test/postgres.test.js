'use strict';
// Postgres path via pg-mem (Neon dialect proof without a real cloud account).
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { newDb } = require('pg-mem');
const { createServer } = require('../server');

const randPw = () => `Pw${crypto.randomBytes(9).toString('hex')}7`;
let pool; let server; let base;
const A = { email: 'pg-a@test.example', password: randPw(), cookie: null };

async function req(method, p, { cookie, body } = {}) {
  const res = await fetch(base + p, {
    method,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* html */ }
  const setCookie = res.headers.get('set-cookie');
  return { status: res.status, json, text, cookie: setCookie ? setCookie.split(';')[0] : null };
}

before(async () => {
  const mem = newDb();
  const pg = mem.adapters.createPg();
  pool = new pg.Pool();
  server = await createServer({ dbPool: pool });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server.closeAllConnections) server.closeAllConnections();
  await new Promise((r) => server.close(r));
  await pool.end();
});

test('postgres health reports dbMode postgres with real notes', async () => {
  const h = await req('GET', '/api/health');
  assert.equal(h.json.dbMode, 'postgres');
  assert.ok(h.json.notes >= 60);
});

test('postgres auth + note progress + quiz + own note + task', async () => {
  const reg = await req('POST', '/api/auth/register', { body: {
    name: 'PG Student', email: A.email, password: A.password, course: 'B.Com',
  } });
  assert.equal(reg.status, 201);
  assert.equal(reg.json.user.role, 'admin', 'first user admin on postgres too');
  A.cookie = reg.cookie;

  const subs = await req('GET', '/api/subjects', { cookie: A.cookie });
  const py = subs.json.subjects.find((s) => s.slug === 'python');
  const topic = py.topics[0].slug;
  const done = await req('POST', `/api/notes/python/${topic}/progress`, {
    cookie: A.cookie, body: { completed: true, bookmarked: true },
  });
  assert.equal(done.json.xpAwarded, 10);

  const note = await req('GET', `/api/notes/python/${topic}`, { cookie: A.cookie });
  const quiz = await req('POST', `/api/notes/python/${topic}/quiz`, {
    cookie: A.cookie, body: { answers: note.json.note.mcqs.map((m) => m.answer) },
  });
  assert.equal(quiz.json.correct, 3);

  const own = await req('POST', '/api/my-notes', { cookie: A.cookie, body: {
    title: 'PG note', subject: 'Python', body: 'Lists are mutable.',
  } });
  assert.equal(own.status, 201);

  const task = await req('POST', '/api/tasks', { cookie: A.cookie, body: { title: 'Revise python' } });
  assert.equal(task.status, 201);

  const dash = await req('GET', '/api/dashboard', { cookie: A.cookie });
  assert.ok(dash.json.summary.totalXp >= 25);
  assert.ok(dash.json.summary.streak >= 1);
});

test('postgres admin note publish + feedback', async () => {
  const created = await req('POST', '/api/admin/notes', { cookie: A.cookie, body: {
    subject_name: 'Physics', title: 'Newton Laws',
    intro: 'Newton laws of motion describe how forces change the movement of objects, from rest to acceleration.',
    key_points: ['First law: inertia', 'Second law: F = ma', 'Third law: action-reaction'],
    published: true,
  } });
  assert.equal(created.status, 201);
  const subs = await req('GET', '/api/subjects');
  assert.ok(subs.json.subjects.find((s) => s.slug === 'physics'));
  const fb = await req('POST', '/api/feedback', { body: {
    category: 'idea', message: 'Please add Chemistry notes',
  } });
  assert.equal(fb.status, 201);
  const stats = await req('GET', '/api/admin/stats', { cookie: A.cookie });
  assert.equal(stats.status, 200);
  assert.ok(stats.json.stats.users >= 1);
});
