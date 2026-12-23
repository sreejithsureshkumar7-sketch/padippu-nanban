# Padippu Nanban by CodeQor — Design (UI/UX first)

## Product in one line
A daily study friend for every learner: **real notes** (14 subjects, 70
exam-ready topics) + study plan/focus timer + skill roadmaps + coding
practice + English speaking practice, with streak/XP so the daily habit
forms. The UI language is **English / தமிழ் only** — a language toggle
switches between English and Tamil (proper Tamil script), English is the
default, and no Romanized Tamil is used. Owner rule: all notes are real
notes — no sample/placeholder content anywhere.

## Users & flow
- Guest: can browse subjects and read notes (value first, no login wall),
  see coding problems and English words. Saving progress needs login.
- Student: register (name, email, password, course, year) → dashboard
  "Today's plan" (இன்றைய திட்டம்) → read note → flashcards/quiz → XP +
  streak → daily coding challenge + 5 English sentences → weekly
  progress report.
- Admin (first register or ADMIN_EMAIL): add/edit/publish real teacher
  notes, read feedback, see stats.

## Screens (hash routes, mobile-first)
1. `#/home` Dashboard — greeting by name, streak flame count, XP, level bar,
   today's tasks, continue learning (last note), daily coding + English card,
   exam countdown, weak topics.
2. `#/notes` Notes library — search box, subject grid (icon, colour, topic
   count, completed %), bookmarks filter, "My notes" (own private notes).
3. `#/subject/:slug` — topic list with completed/bookmark marks.
4. `#/note/:subject/:topic` — reader: intro, Tamil-script (தமிழ்) help
   line, key points, example/code block, exam points, buttons: Bookmark,
   Completed, Flashcards, Quiz, Print/Download.
5. `#/flashcards/...` — flip cards from key points. `#/quiz/...` — 3 MCQs,
   instant score, weak-topic saved.
6. `#/plan` Study plan — tasks CRUD (subject, date), focus timer
   5/10/15/25/50 min with start/pause/reset + session log, exam date +
   syllabus % per subject.
7. `#/skills` Roadmaps — 4 tracks, step checklist, proof/project link.
8. `#/coding` — daily challenge card, language filter, problem list with
   difficulty + solved mark. `#/problem/:id` — statement, editor (textarea,
   mono font), Run & Check (JS runs in sandboxed iframe; others keyword
   check), hint, solution reveal after attempt, explanation.
9. `#/english` — tabs: Words (flashcard + quiz), Sentences (Tamil-script
   sentence + English sentence; listen via speechSynthesis, speak
   practice via speechRecognition when available, self-check fallback),
   Interview Q&A (listen + practice), daily quiz.
10. `#/progress` — streak, XP, weekly activity bars, weak topics, totals.
11. `#/profile` — name/course/year edit, theme toggle, English / தமிழ்
    language toggle, feedback form, Privacy/Terms/About links, logout.
    Admin section when role=admin (add/edit/publish notes, feedback
    list, stats).
12. `#/login`, `#/register`, `#/privacy`, `#/terms`, `#/about`.

## Visual system
- Font: system stack (fast, no webfont download); mono for code.
- Light: bg #F6F7FB, surface #FFFFFF, text #14172B, muted #5B6070,
  primary indigo #4F46E5, accent amber #D97706, success #15803D.
- Dark (toggle, saved): bg #0E1020, surface #171A2E, text #EEF0FF,
  muted #9AA0B8, primary #818CF8.
- Subject colours per subject card (blue/teal/violet/amber/rose/green...).
- Radius 14px cards, 10px inputs; soft shadow; 1px borders.
- Buttons: primary height 46–48px (not oversized — owner feedback from
  SevaiReady), tap targets ≥44px, full-width primary on mobile forms,
  secondary = outline. Chips 36px for filters with 44px hit area padding.
- Bottom nav (mobile): Home, Notes, Coding, English, More(Plan/Skills/
  Progress/Profile menu). Desktop: top nav, max-width 1040px content,
  subject grid 3 cols (mobile 2 cols, small 1–2).
- Icons: inline SVG line icons only (book, code, mic, flame, check,
  bookmark, timer, target, chart, user) — no emoji as icons.
- Note reader: 17px/1.65 line-height, code block dark surface scroll-x,
  print stylesheet shows only the note (download = print to PDF).

## Interaction rules
- Every button works; loading state on submit; error messages in the
  selected language (English or தமிழ்).
- Language: English / தமிழ் toggle, English by default; the choice is
  remembered. Labels, messages and help text use English or proper
  Tamil script only.
- Offline: PWA shell cached; API never cached; offline banner text.
- XP: note complete +10, quiz correct +5 each, coding solved +20,
  English quiz correct +5, focus session +15, roadmap step +10, task done +5.
  XP awarded server-side once per item (no farming by repeat clicks;
  quiz/coding re-attempts give XP only on first pass/solve).
- Streak: any XP activity on a day counts; IST date.
