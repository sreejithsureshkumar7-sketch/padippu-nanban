# Padippu Nanban — Real-World Check

Sreejith's instruction: check and analyse the app fully for real-world
use, and make it useful for everyone. This file records what was
checked, what the limits are, and what to check on the phone after
deploy. The app language is English / தமிழ் only (toggle, English by
default, proper Tamil script); no Romanized Tamil is used.

## Useful for everyone (not only B.Sc CS)

- Profile course-agnostic: course/class/work free text (school, any degree,
  job seeker), year/stage, goal.
- English, skills roadmaps, coding, study plan/focus, aptitude and
  communication notes usable by any learner.
- Notes library: admin can add a brand-new subject (Accountancy, Physics,
  B.Com…) from the admin page and publish — students see it immediately,
  no code change (tested end-to-end).
- Guests read all notes without login (value first); login only saves
  progress. Feedback has a "note request" category so students can ask for
  their course notes.

## Flows walked / tested (automated, 24 tests)

1. First-time phone user: open → guest notes browse/search → read note →
   register → dashboard (streak/XP/today plan/daily challenge) → bookmark +
   complete note → flashcards → quiz (wrong answers create weak topic,
   correct answers clear it) → study task + focus session + exam countdown
   → roadmap step + proof link → daily coding (JS run/check, SQL check,
   solution locked until first attempt) → English words/sentences/interview/
   daily quiz → progress (weekly chart, weak topics) → logout.
2. Admin: first-register admin, add/publish/unpublish new-course note,
   feedback queue, stats. Non-admin blocked (403) on every admin route.
3. Postgres (Neon dialect) path via pg-mem: same flows on cloud DB adapter.
4. Smoke check on a locally started server: `/`, app.js, styles, sw,
   manifest, icon, health, subjects, note read, search, problems, English,
   roadmaps, dashboard — all HTTP 200 with real note content.

## Empty / error / offline states

- Empty states written for: no tasks, no exams, no own notes, no bookmarks,
  no weak topics, no English activity, no feedback, search with no result.
- Errors: messages in the selected language (English or தமிழ்) for
  validation, duplicate email, wrong password, rate limit and offline
  fetch failure; form errors stay on the form (no data
  loss), submit buttons disable while saving and re-enable on error.
- Offline/slow: PWA shell cached (app opens without internet; API data never
  cached), offline banner, loading text warns first load may wait for the
  free server to wake (same pattern as OfferCheck/SevaiReady upgrades).
- Small screens: mobile-first layout, bottom nav, text wraps
  (overflow-wrap), code blocks scroll/wrap, buttons 46–48px, tap targets
  ≥44px, subject grid 1→2→3 columns. Dark + light themes both styled.
- XP anti-farming: note/quiz/coding/roadmap/task XP pays once per item;
  English XP capped once per kind per day (all tested).

## Security / robustness

- Passwords scrypt-hashed with per-user salt; session token hashed in DB,
  HttpOnly SameSite cookie, Secure in production. No default password.
- Security headers: CSP (script/style same-origin; sandboxed iframe only for
  student JS practice), nosniff, frame-ancestors none, referrer policy,
  permissions policy (mic only for speaking practice).
- Student JS code runs ONLY in a sandboxed browser iframe
  (`sandbox="allow-scripts"`, opaque origin, 5s timeout) — never on server,
  cannot touch app/cookies/storage.
- All user content (own notes, feedback, admin notes, profile) rendered
  through HTML escaping; JSON responses unicode-escape `<>&`.
- Rate limits on auth/write/feedback; CSRF origin check on mutations;
  body size cap; input length/enum/date validation; proof links must be
  http(s); feedback honeypot + duplicate guard.
- No secrets in project/ZIP: `.env` gitignored, only `.env.example` with
  placeholders; ZIP excludes node_modules and local DB files (verified).

## Known limits (honest)

- Speaking practice mic needs Chrome/Edge with mic permission; other
  browsers get the self-check flow (listen + speak aloud + tap correct).
  Speech voices depend on the phone's TTS voices.
- Non-JS coding check is keyword-based (must-contain), not a compiler —
  it confirms the right constructs, not full correctness. JS is fully
  test-checked in the sandbox.
- Seed notes are strong revision/exam notes, not a full textbook or a
  replacement for the college syllabus/teacher notes. Admin publishing is
  how real teacher notes get added over time.
- Free hosting sleeps: first open after idle can take ~30–60s (loading
  message explains this). Data is safe in Neon once `DATABASE_URL` is set.
- No push notifications (streak reminder is in-app only) in v1.

## Final presentation-readiness check (2026-12-23, v1.1.0)

One full check was run as a first-time college student, before Sreejith
presents the app to college students. Automated suite: 24/24 tests pass
(includes a language test asserting English + Tamil script only in seed
content, served UI and API errors). A separate 35-step live-server check
passed every step:

- Guest first open: home shell, language toggle present, phone viewport,
  Tamil font stack, bottom nav, small-screen media rules, PWA manifest
  and service worker, health counts (14 subjects / 70 notes / 35 problems
  / 71 words / 54 sentences), guest dashboard with daily problem and
  sentences.
- Register as a student, session, dashboard (streak 0 before first
  activity, streak and XP rise after activity), subjects list, read a
  note with its Tamil-script help line, bookmark + complete, quiz at
  100%, note search.
- Errors in both languages: Tamil-script 404 and login errors with
  X-Lang: ta, English errors with X-Lang: en.
- Coding: problem list, JavaScript solution run against its tests and
  submitted, solution + Tamil explanation after the attempt.
- English: words/sentences/interview load, practice result saved.
- Study plan: add task, focus session, exam countdown; roadmap step
  completed; progress report; feedback submitted; empty my-notes list.
- Logout, logged-out state, login again.

Not covered here (needs his real phone after deploy): visual layout on
his exact phone, mic speaking permission, install-to-home-screen, and
offline open. Those are in the phone-check list below.

## Sreejith phone check after deploy (pending his approval)

1. Open the live link on the phone. First open may wait ~30–60s while the
   free server wakes; the loading message should explain this.
2. Register FIRST with the ADMIN_EMAIL address so he is admin, before
   sharing the link with any student.
3. Switch the language button once: English → தமிழ் → English. Menus,
   buttons and messages must change fully; no Romanized Tamil anywhere.
4. Read 2–3 notes (text size, Tamil-script help line, example code wrap,
   print/PDF if needed), bookmark one, complete one, take one quiz.
5. One JavaScript coding problem (Run & Check), then view the solution
   and its Tamil explanation.
6. English: listen to one sentence, try speaking practice once (allow
   mic permission in Chrome), do the daily quiz.
7. Study plan: add one task, run the 5-minute focus timer, add one exam
   date. Complete one roadmap step.
8. Send one feedback message and confirm it appears in the admin page.
9. Install the app (Add to Home screen), open it once with internet off
   (offline banner should show), check dark mode, then logout and login.
10. Admin: add one real teacher note, publish it, and confirm it appears
    in the notes library. Only then share STUDENT-ANNOUNCEMENT.md with
    the live link filled in.
