# Padippu Nanban by CodeQor

A daily study friend for **every learner** — school, college, job seeker.
Real exam notes + study plan + skill roadmaps + coding practice + English
speaking practice, with streak/XP so the daily habit forms.

The app language is **English / தமிழ் only**: a language toggle switches
between English and Tamil (proper Tamil script), and English is the
default. No Romanized Tamil is used anywhere in the app.

Owner rule (Sreejith): **all notes are real notes** — no sample, placeholder
or lorem content anywhere. Every note is exam-usable: definition, a
Tamil-script (தமிழ்) help line, explained key points, real example/code,
exam-important points, and 3 MCQs with explanations.

## What's inside (verified counts)

- **Notes library: 14 subjects, 70 real notes** (5 topics each)
  C Programming, Data Structures, DBMS, Operating System, Computer
  Networks, Java, Python, HTML & CSS, JavaScript, Software Engineering,
  Discrete Mathematics, General English, Aptitude & Basic Maths,
  Communication Skills.
  Browse, search, read in-app (no Google-search step), bookmark, mark
  completed, flashcards, quiz with weak-topic tracking, print/PDF download.
- **Own private notes** — students save class/revision notes (only they see).
- **Admin notes** — admin adds/edits/publishes real teacher notes for ANY
  course (Arts, Commerce, Science, Engineering…) with no code change.
- **Study plan** — tasks, focus timer (5/10/15/25/50 min), exam countdown,
  syllabus % tracker.
- **Skill roadmaps (4)** — Web Development, UI/UX, Python & Data, English
  Communication; step checklist + proof/project link.
- **Coding practice: 35 problems** — JavaScript (8, runs in a sandboxed
  browser iframe with test checks; no server code execution), Python,
  Java, SQL, HTML, CSS (answer check), hints, solution after first attempt,
  Tamil-script / simple English explanations, daily challenge.
- **English** — 71 words (Tamil-script meaning + example), 54 Tamil-script
  (தமிழ்) → English daily sentences with listen (speechSynthesis), speaking
  practice (speechRecognition when the browser supports it, self-check
  fallback), 13 interview Q&A, daily word quiz.
- **Progress** — streak (IST), XP/levels (anti-farming: each item pays
  once), weekly XP chart, weak topics, activity summary.
- **Account** — register/login (scrypt password hash, HttpOnly session
  cookie), profile (course/year/goal — any learner, not only CS),
  feedback/note-request, Privacy/Terms/About.
- **Admin** — first registered user becomes admin, or set `ADMIN_EMAIL`.
  Stats, note publish/unpublish/delete, feedback queue.
- **PWA** — installable, offline app shell, dark/light mode, mobile-first,
  bottom nav, buttons 46px, tap targets ≥44px, line icons (no emoji).
- **Design** — one chalkboard-green primary on warm paper neutrals, flat
  1px-border surfaces, no gradients/shadows/rainbow cards (see DESIGN.md).
- **Language** — English / தமிழ் toggle, English by default. Labels,
  messages and help text are in English or proper Tamil script only.

Guests can read all notes and see problems/words without login; saving
progress needs an account.

## Run locally

```bash
npm ci
npm start          # http://127.0.0.1:4176 (SQLite in data/app.db)
npm test           # API + Postgres (pg-mem) tests
```

## Database

- `DATABASE_URL` set → cloud Postgres (Neon pooled string). Data survives
  free-host sleep/restart/redeploy.
- Unset → local SQLite file (`DB_PATH`, default `data/app.db`) for dev/test.

## Deploy

See `DEPLOY.md`: new Neon project + Render free service
`padippu-nanban-codeqor`. Secrets only in the Render dashboard — never in
chat or GitHub. **Not deployed** until Sreejith approves and deploys himself.

## Structure

- `server.js` — API + static server, security headers, rate limits
- `lib/db.js` — dual DB adapter (Postgres/SQLite), all persistence
- `lib/auth.js` — scrypt passwords, hashed session tokens
- `lib/notes-a.js` … `lib/notes-d.js` — the 70 real seed notes
- `lib/practice.js` — coding problems, English bank, roadmaps
- `public/` — SPA (index.html, app.js, styles.css, sw.js, manifest, icon)
- `test/` — `api.test.js`, `postgres.test.js`
- `DESIGN.md` — UI/UX design; `REAL-WORLD-CHECK.md` — real-world analysis
