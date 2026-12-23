# Padippu Nanban — Deploy Guide

This uses the same **free route** as OfferCheck / SevaiReady / Uyir Nanban:
Neon Postgres (database) + Render free (website). Do not deploy without
Sreejith's approval. Secrets (`DATABASE_URL`, `ADMIN_EMAIL`) go **only in
the Render dashboard** — never in chat and never in GitHub.

## தமிழ் சுருக்கம்

- முதலில் Neon-இல் புதிய திட்டம் உருவாக்கி, pooled connection string-ஐ
  நகலெடுக்கவும். அதுவே `DATABASE_URL`.
- பின்னர் GitHub-இல் `padippu-nanban` என்ற புதிய repo உருவாக்கி,
  திட்டக் கோப்புகளை push செய்யவும்.
- Render-இல் அந்த repo-வைத் தேர்ந்தெடுத்து, `DATABASE_URL` மற்றும்
  `ADMIN_EMAIL` ஆகியவற்றை அங்கே மட்டும் உள்ளிட்டு Deploy செய்யவும்.
- இறுதியில், இணைப்பைப் பகிர்வதற்கு முன் நீங்களே முதலில் பதிவு செய்து
  admin ஆகவும். ரகசியங்களை chat-இலோ GitHub-இலோ போட வேண்டாம்.

## Step 1: Neon database (new project)

1. Log in at neon.tech.
2. Create a **New Project** named `padippu-nanban`.
   (Do not reuse another app's database.)
3. Open the project and find the **Connection string**. Select the
   **Pooled connection** — the host name must contain `-pooler`.
4. Copy the full string. This is your `DATABASE_URL`.
   Do not send it to anyone and do not paste it in chat.

## Step 2: GitHub repo

1. Create a new **public** repo on GitHub named `padippu-nanban`.
2. Push this project's files (`.env`, `node_modules` and `data/*.db`
   will not be pushed — they are already listed in `.gitignore`).
3. Before pushing, check once more and confirm that the repo contains
   no password and no connection string.

## Step 3: Render service

1. Log in at render.com → **New +** → **Blueprint** (or Web Service).
2. Select the GitHub repo `padippu-nanban`. The `render.yaml` file
   creates the service automatically: name `padippu-nanban-codeqor`,
   free plan.
3. When it asks for environment variables, enter:
   - `DATABASE_URL` = the Neon pooled string copied in Step 1
   - `ADMIN_EMAIL` = your email (register with this email to be admin)
4. Press **Deploy**. The build can take 2–4 minutes.
5. You will get this link: `https://padippu-nanban-codeqor.onrender.com`

## Step 4: First check (on your phone)

1. Open the link. If the free server was asleep, the first load can
   take 30–60 seconds — that is normal.
2. Open the Notes page: check that there are 14 subjects, and open one
   note to confirm it can be read.
3. **Register first yourself** (with the `ADMIN_EMAIL` address) — you
   are the admin. Only after that, share the link with friends.
4. Try the quiz, a coding challenge and English listening once each.
   Also try the English / தமிழ் language toggle.
5. In the browser menu, choose **Add to Home screen / Install app** —
   it will appear like an app.

## If something goes wrong

- **Page does not load / very slow**: the free server is waking up.
  Wait 1 minute and refresh.
- **Register/login error**: in Render → Environment, check that
  `DATABASE_URL` is correct (the pooled string, containing `-pooler`).
- **Data is not saved**: without `DATABASE_URL`, data on Render is only
  temporary. It becomes permanent only when the Neon string is set.
- **Admin page does not appear**: check that you logged in with the
  same email set in `ADMIN_EMAIL`. Otherwise, the first registered
  account is the admin.
