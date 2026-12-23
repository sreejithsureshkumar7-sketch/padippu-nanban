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

## Reference analysis — how real education apps look (v1.2.0 redesign)

Owner feedback: the app looked AI-made (indigo-to-violet gradient hero,
a different saturated colour tile per subject, soft shadow on every card,
purple-tinted greys). Studied how established learning products present
themselves, and what makes them read as "real software":

- **Khan Academy / Coursera / edX (course catalogues):** white/paper
  background, one brand colour used for links, primary buttons and the
  active nav state only; course identity comes from the title and a
  small icon, not a coloured card. Headings are plain text on the page —
  no marketing banner inside the product.
- **Duolingo (habit learning):** even with a playful brand, the lesson
  surface itself is flat white, one green for "correct/continue", grey
  borders, big readable type. Colour means state, not decoration.
- **Quizlet / Anki (flashcards & notes):** the card is a plain bordered
  surface; typography does the work. Nothing glows, nothing floats.
- **Notion / Google Classroom (reading & lists):** neutral warm greys,
  1px dividers instead of boxed-and-shadowed cards, lists separated by
  hairlines, selection shown by a light tint of the one accent.
- **Common thread:** one primary colour, neutrals for ~95% of pixels,
  flat surfaces, hairline borders, consistent 8px radius, restrained
  type scale, generous line-height on reading surfaces, semantic colour
  (green/amber/red) only where it reports a result.

## Visual system (v1.2.0)

- **One primary: chalkboard green `#1B5E4B`** — chosen for this product:
  the classroom board students already associate with studying, calm for
  long reading sessions, and distinct from the indigo/violet every
  AI-generated template defaults to. White text on it is 7.6:1 (AA/AAA);
  as link text on paper it is 7.3:1. It is used only for primary
  buttons, links, active nav, progress fill, selected state and icon
  tiles (as a light tint `#E7F0EC` with green line icon).
- **Neutrals (warm paper, not purple-grey):** bg `#FAF9F6`, surface
  `#FFFFFF`, quiet fill `#F1F0EA`, text `#1C1E1A`, muted `#5C6058`
  (6.1:1 on bg), border `#E0DED4`, strong border `#C9C6B8`.
- **Semantic only:** success `#1E7A34`, warning `#8A5A00`, danger
  `#B3261E`, each with a pale tint for result/error surfaces. Difficulty
  badges are semantic text on the tint — no candy fills. Subject colour
  data still exists in the API but the UI no longer paints with it:
  every subject tile is the same tint + line icon; name and icon carry
  identity, like a course catalogue.
- **Dark mode:** neutral charcoal (`#16181A` bg, `#1E2124` surface),
  primary lightens to `#8FD0B8` with dark text on filled buttons
  (9.3:1); semantic colours lighten the same way. No navy/purple cast.
- **Flat:** no gradients, no glow, no shadows (toast is a plain dark
  bar). Separation is 1px borders and hairline dividers. Stats are one
  divided strip, not four floating cards. Guest home opens with a plain
  heading block on paper — no hero banner.
- **Shape & spacing:** one radius, 8px (pills only for chips/badges);
  4/8px spacing steps; content max-width 1040px.
- **Type:** system stack (fast, Tamil script included); one scale —
  28/20/16 headings, 16 body, 14 small, 13 caption. Note reader is the
  product surface: 17px/1.7, article capped at 780px and centred,
  section headings separated by hairlines, code on neutral charcoal
  `#21241F`. Tamil help box is primary-tint with a 3px green rule.
- **Buttons/controls:** primary 46px, chips and icon buttons 44px,
  check circles 28px visual with a 44px hit area, `:focus-visible`
  outline in primary, `prefers-reduced-motion` respected.
- Bottom nav (mobile): Home, Notes, Coding, English, More; active item
  is green with a 2px top rule. Desktop: top nav with underline active
  state. Icons: inline SVG line icons only — no emoji anywhere.
- Print stylesheet shows only the note (download = print to PDF).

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
