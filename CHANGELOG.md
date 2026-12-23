# Changelog

## 1.2.0 — 2026-12-23
- UI/UX redesign: removed the AI-template look (indigo-to-violet gradient
  hero, rainbow subject tiles, soft shadows, purple-tinted greys).
- One primary colour — chalkboard green #1B5E4B — on warm paper neutrals;
  flat surfaces, 1px borders, 8px radius, semantic colour only for
  success/warning/danger. Subject tiles are uniform tint + line icon.
- Note reader: 17px/1.7, 780px centred article, hairline section rules.
- Dark mode is neutral charcoal with a lightened green primary.
- No feature, content, API or schema change: 14 subjects, 70 notes,
  35 coding problems, 71 words, 54 sentences, English / தமிழ் only.
- Added test/design.test.js guarding the design system.

## 1.1.0 — 2026-12-23
- Language change: Romanized Tamil removed everywhere. The app now uses
  **English and Tamil (தமிழ், proper Tamil script) only**.
- Added an English / தமிழ் language toggle; English is the default.
- Notes now carry a Tamil-script help line, and English-practice
  sentences are shown in Tamil script with their English meaning.
- Documentation (README, DEPLOY, DESIGN, REAL-WORLD-CHECK) updated to
  match: simple English, with a short Tamil-script summary in DEPLOY.md.
- No content counts changed: 14 subjects, 70 notes, 35 coding problems,
  71 words, 54 sentences.

## 1.0.0 — 2026-12-23
- First complete build (local only, not deployed; Sreejith approval pending).
- 14 subjects / 70 real exam notes with Tamil-script (தமிழ்) help,
  examples, exam points, 3 MCQs each; search, bookmark, complete,
  flashcards, quiz, weak topics, print/PDF, own private notes, admin
  publish for any course.
- Study plan: tasks, focus timer, exam countdown, syllabus %.
- 4 skill roadmaps with proof links.
- 35 coding problems (JS sandboxed run + tests; Python/Java/SQL/HTML/CSS check).
- English: 71 words, 54 sentences, speaking practice, 13 interview Q&A, daily quiz.
- Streak/XP/levels with anti-farming, weekly progress, weak topics.
- Auth + admin (first register / ADMIN_EMAIL), feedback, Privacy/Terms/About.
- PWA offline shell, dark/light, mobile-first. SQLite local / Neon Postgres.
- 23 automated tests passing (API + pg-mem Postgres).
