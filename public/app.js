'use strict';
/* Padippu Nanban by CodeQor — SPA. All user content rendered via esc(). */
const $app = document.getElementById('app');
const state = { user: null, subjects: null, english: null, problems: null, roadmaps: null };

/* Language: English (default) or Tamil script. Choice saved in localStorage. */
let LANG = localStorage.getItem('pn-lang') === 'ta' ? 'ta' : 'en';
function L(en, ta) { return LANG === 'ta' ? ta : en; }
function applyStaticLang() {
  document.documentElement.lang = LANG;
  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.textContent = LANG === 'ta' ? 'English' : 'தமிழ்';
    langBtn.setAttribute('aria-label', L('Switch to Tamil', 'ஆங்கிலத்திற்கு மாற்றவும்'));
  }
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.setAttribute('aria-label', L('Dark / light mode', 'இருண்ட / வெளிச்ச முறை'));
  document.querySelectorAll('[data-en]').forEach((el) => {
    el.textContent = LANG === 'ta' ? (el.dataset.ta || el.dataset.en) : el.dataset.en;
  });
  document.querySelectorAll('[data-en-aria]').forEach((el) => {
    el.setAttribute('aria-label', LANG === 'ta' ? (el.dataset.taAria || el.dataset.enAria) : el.dataset.enAria);
  });
  const offline = document.getElementById('offlineBar');
  if (offline) offline.textContent = L(
    'You are offline — the app shell will open, but new data will not load. Refresh when the connection returns.',
    'இணையம் இல்லை — செயலி திறக்கும், ஆனால் புதிய தரவு வராது. இணைப்பு வந்ததும் புதுப்பிக்கவும்.');
  const footerNote = document.getElementById('footerNote');
  if (footerNote) footerNote.innerHTML = L(
    '<strong>Padippu Nanban by CodeQor</strong> — real notes, daily practice, useful for everyone.',
    '<strong>Padippu Nanban by CodeQor</strong> — உண்மையான குறிப்புகள், தினசரி பயிற்சி, அனைவருக்கும் பயனுள்ளது.');
  const loadingText = document.getElementById('loadingText');
  if (loadingText) loadingText.textContent = L(
    'Padippu Nanban is loading… server wake aagudhu, konjam wait pannunga (first time 30-60 seconds aagalam).',
    'Padippu Nanban ஏற்றப்படுகிறது… சேவையகம் விழித்தெழுகிறது, சிறிது காத்திருக்கவும் (முதல் முறை 30-60 வினாடிகள் ஆகலாம்).');
}

function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
const ICONS = {
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6 16.5M12 11.5l6 5"/>',
  coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M7 2v2M11 2v2"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
  braces: '<path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20z"/>',
  calculator: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-6.5 0-3-2-5.5-3.5-7C14 6.5 13 4.5 13 2c-3 2-5 4.8-5 8-1-.5-1.8-1.4-2.3-2.5C4.9 9 4 11 4 13.5 4 18 7.5 22 12 22z"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  chart: '<line x1="4" y1="20" x2="4" y2="10"/><line x1="10" y1="20" x2="10" y2="4"/><line x1="16" y1="20" x2="16" y2="13"/><line x1="2" y1="20" x2="22" y2="20"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
  printer: '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.book}</svg>`;
}
let toastTimer = null;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3400);
}
// On GitHub Pages there is no backend, so read public data from the live
// Render server. Login/saving still needs the Render site (session cookie
// is SameSite=Lax and write requests are same-origin only by design).
const API_BASE = location.hostname.endsWith('.github.io')
  ? 'https://padippu-nanban-codeqor.onrender.com' : '';
let serverAwake = false;
async function api(path, options = {}) {
  let res;
  // Free server sleeps when idle: a slow first request says so clearly.
  const wakeTimer = serverAwake ? null : setTimeout(() => toast(L(
    'Server wake aagudhu — konjam wait pannunga. First time 30-60 seconds aagalam.',
    'சேவையகம் விழித்தெழுகிறது — சிறிது காத்திருக்கவும். முதல் முறை 30-60 வினாடிகள் ஆகலாம்.')), 4000);
  try {
    res = await fetch(API_BASE + path, {
      method: options.method || 'GET',
      headers: {
        'X-Lang': LANG,
        ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    if (wakeTimer) clearTimeout(wakeTimer);
    throw new Error(L('No internet connection. Check your connection and try again.', 'இணைய இணைப்பு இல்லை. உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.'));
  }
  if (wakeTimer) clearTimeout(wakeTimer);
  serverAwake = true;
  let data = {};
  try { data = await res.json(); } catch { /* non-json */ }
  if (!res.ok) throw new Error(data.error || L('Something went wrong. Please try again.', 'ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.'));
  return data;
}
function loading(msg) {
  $app.innerHTML = `<div class="loading"><div class="spinner"></div><p>${esc(msg || L('Loading…', 'ஏற்றப்படுகிறது…'))}</p>
    ${serverAwake ? '' : `<p class="muted small">${L(
      'First time server wake aagudhu — 30-60 seconds aagalam, konjam wait pannunga.',
      'முதல் முறை சேவையகம் விழித்தெழுகிறது — 30-60 வினாடிகள் ஆகலாம், சிறிது காத்திருக்கவும்.')}</p>`}</div>`;
}
function errorView(err, retryHash) {
  $app.innerHTML = `<div class="card"><h1>${L('Oops', 'அடடா')}</h1><div class="error-box">${esc(err.message)}</div>
    <div class="btn-row"><button class="btn" onclick="location.reload()">${L('Try again', 'மீண்டும் முயற்சிக்கவும்')}</button>
    <a class="btn btn-outline" href="${esc(retryHash || '#/home')}">${L('Go home', 'முகப்புக்குச் செல்லவும்')}</a></div></div>`;
}
function needLogin(next) {
  $app.innerHTML = `<div class="card center"><h1>${L('Please log in', 'உள்நுழையவும்')}</h1>
    <p class="muted">${L('You do not need to log in to read notes. Log in to save your progress, XP and streak.', 'குறிப்புகளைப் படிக்க உள்நுழைவு தேவையில்லை. உங்கள் முன்னேற்றம், XP மற்றும் தொடர் நாட்களைச் சேமிக்க உள்நுழையவும்.')}</p>
    <div class="btn-row" style="justify-content:center">
      <a class="btn" href="#/login">${L('Log in', 'உள்நுழையவும்')}</a>
      <a class="btn btn-outline" href="#/register">${L('Create account', 'கணக்கை உருவாக்கவும்')}</a>
      <a class="btn btn-ghost" href="#/notes">${L('Go to notes', 'குறிப்புகளுக்குச் செல்லவும்')}</a>
    </div></div>`;
  if (next) sessionStorage.setItem('afterLogin', next);
}
function setActiveNav(key) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === key);
  });
}
function refreshAuthBtn() {
  const btn = document.getElementById('authBtn');
  if (state.user) { btn.textContent = state.user.name.split(' ')[0]; btn.href = '#/profile'; }
  else { btn.textContent = L('Log in', 'உள்நுழையவும்'); btn.href = '#/login'; }
}
// theme
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('pn-theme', t);
  document.getElementById('themeBtn').innerHTML = icon(t === 'dark' ? 'sun' : 'moon');
}
applyTheme(localStorage.getItem('pn-theme')
  || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
document.getElementById('themeBtn').addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});
applyStaticLang();
document.getElementById('langBtn').addEventListener('click', () => {
  LANG = LANG === 'ta' ? 'en' : 'ta';
  localStorage.setItem('pn-lang', LANG);
  applyStaticLang();
  refreshAuthBtn();
  const y = window.scrollY;
  route().then(() => window.scrollTo({ top: y }));
});
function updateOffline() {
  document.getElementById('offlineBar').hidden = navigator.onLine;
}
window.addEventListener('online', updateOffline);
window.addEventListener('offline', updateOffline);
updateOffline();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* offline shell optional */ });
}
function speak(text) {
  if (!('speechSynthesis' in window)) { toast(L('This browser has no voice. Read the text aloud and practise.', 'இந்த உலாவியில் குரல் வசதி இல்லை. உரையைச் சத்தமாகப் படித்துப் பயிற்சி செய்யவும்.')); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-IN'; u.rate = 0.92;
  speechSynthesis.speak(u);
}
function daysUntil(dateStr) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  return Math.round((target - today) / 86400e3);
}

/* ---------------- Home / Dashboard ---------------- */
async function viewHome() {
  setActiveNav('home'); loading(L('Loading dashboard…', 'முகப்பு ஏற்றப்படுகிறது…'));
  const d = await api('/api/dashboard');
  if (!d.user) {
    $app.innerHTML = `
      <section class="hero">
        <h1>Padippu Nanban</h1>
        <p>${L('Real exam notes, daily coding practice, English speaking practice and a study plan — everything in one app, useful for everyone. You do not need to log in to read notes.', 'உண்மையான தேர்வுக் குறிப்புகள், தினசரி நிரலாக்கப் பயிற்சி, ஆங்கிலப் பேச்சுப் பயிற்சி மற்றும் படிப்புத் திட்டம் — அனைத்தும் ஒரே செயலியில், அனைவருக்கும் பயனுள்ளது. குறிப்புகளைப் படிக்க உள்நுழைவு தேவையில்லை.')}</p>
        <div class="btn-row">
          <a class="btn" href="#/notes">${icon('book')} ${L('Start reading notes', 'குறிப்புகளைப் படிக்கத் தொடங்கவும்')}</a>
          <a class="btn btn-outline" href="#/register">${L('Free account', 'இலவசக் கணக்கு')}</a>
        </div>
      </section>
      <div class="grid">
        <a class="subject-card" href="#/notes"><div class="subject-head"><span class="subject-icon">${icon('book')}</span><div><h3>${L('Real Notes Library', 'உண்மையான குறிப்புகள் நூலகம்')}</h3><p class="muted small">${L('Computer Science, aptitude, English and communication — exam-ready notes, quizzes and flashcards.', 'கணினி அறிவியல், திறனாய்வு, ஆங்கிலம் மற்றும் தகவல் தொடர்பு — தேர்வுக்குத் தயாரான குறிப்புகள், வினாடி வினாக்கள் மற்றும் நினைவு அட்டைகள்.')}</p></div></div></a>
        <a class="subject-card" href="#/coding"><div class="subject-head"><span class="subject-icon">${icon('code')}</span><div><h3>${L('Daily Coding', 'தினசரி நிரலாக்கம்')}</h3><p class="muted small">${d.dailyProblem ? `${L('Today:', 'இன்று:')} ${esc(d.dailyProblem.title)} (${esc(d.dailyProblem.language)})` : L('HTML, JavaScript, Python, Java and SQL practice.', 'HTML, JavaScript, Python, Java மற்றும் SQL பயிற்சி.')}</p></div></div></a>
        <a class="subject-card" href="#/english"><div class="subject-head"><span class="subject-icon">${icon('mic')}</span><div><h3>${L('English Practice', 'ஆங்கிலப் பயிற்சி')}</h3><p class="muted small">${L('Daily sentences, words and interview practice to speak English from Tamil.', 'தமிழிலிருந்து ஆங்கிலம் பேச தினசரி வாக்கியங்கள், சொற்கள் மற்றும் நேர்காணல் பயிற்சி.')}</p></div></div></a>
      </div>
      ${dailyCards(d)}`;
    return;
  }
  const s = d.summary;
  $app.innerHTML = `
    <h1>${L('Hello', 'வணக்கம்')}, ${esc(d.user.name.split(' ')[0])}</h1>
    <p class="muted">${L('Even a little study today keeps your streak going. A small step every day brings a big result.', 'இன்று சிறிது படித்தாலும் உங்கள் தொடர் நாட்கள் தொடரும். தினமும் ஒரு சிறிய படி பெரிய பலனைத் தரும்.')}</p>
    <div class="stat-row">
      <div class="stat"><b>${s.streak}</b><span>${L('day streak', 'நாள் தொடர்')}</span></div>
      <div class="stat"><b>${s.totalXp} XP</b><span>${L('Level', 'நிலை')} ${s.level}</span></div>
      <div class="stat"><b>${d.notesCompleted}/${d.notesTotal}</b><span>${L('notes completed', 'முடித்த குறிப்புகள்')}</span></div>
      <div class="stat"><b>${d.codingSolved}/${d.codingTotal}</b><span>${L('coding solved', 'தீர்த்த நிரலாக்கம்')}</span></div>
    </div>
    <div class="card">
      <strong>${L('Level', 'நிலை')} ${s.level} ${L('progress', 'முன்னேற்றம்')}</strong> <span class="muted small">(${s.levelXp}/200 XP)</span>
      <div class="progressbar" style="margin-top:8px"><i style="width:${Math.min(100, s.levelXp / 2)}%"></i></div>
      <p class="small muted">${L("Today's focus:", 'இன்றைய கவனம்:')} ${d.focus.todayMinutes} ${L('min', 'நிமிடம்')} · ${L('Total focus:', 'மொத்த கவனம்:')} ${d.focus.totalMinutes} ${L('min', 'நிமிடம்')}</p>
    </div>
    ${d.continueLearning ? `<div class="card"><h3>${L('Continue learning', 'கற்றலைத் தொடரவும்')}</h3>
      <p>${esc(d.continueLearning.subjectName)} — <strong>${esc(d.continueLearning.title)}</strong></p>
      <a class="btn" href="#/note/${esc(d.continueLearning.subjectSlug)}/${esc(d.continueLearning.topicSlug)}">${L('Continue reading', 'தொடர்ந்து படிக்கவும்')}</a></div>` : ''}
    <div class="card"><h3>${L("Today's plan", 'இன்றைய திட்டம்')}</h3>
      ${d.tasks.length ? d.tasks.map((t) => `<div class="task"><span class="grow"><span class="task-title">${esc(t.title)}</span>
        ${t.subject ? `<span class="badge">${esc(t.subject)}</span>` : ''}
        ${t.due_date ? `<div class="small muted">${L('Due:', 'கடைசி நாள்:')} ${esc(t.due_date)}</div>` : ''}</span></div>`).join('')
        : `<p class="muted">${L('No tasks yet. Add what you want to study today on the Plan page.', 'இன்னும் பணிகள் இல்லை. இன்று படிக்க வேண்டியதைத் திட்டப் பக்கத்தில் சேர்க்கவும்.')}</p>`}
      <div class="btn-row"><a class="btn btn-outline" href="#/plan">${icon('calendar')} ${L('Study plan', 'படிப்புத் திட்டம்')}</a>
      <a class="btn btn-ghost" href="#/plan/focus">${icon('timer')} ${L('Focus timer', 'கவன நேரங்காட்டி')}</a></div>
    </div>
    ${d.exams.length ? `<div class="card"><h3>${L('Exam countdown', 'தேர்வு நாட்கணக்கு')}</h3>${d.exams.map((e) => {
      const days = daysUntil(e.exam_date);
      return `<p><strong>${esc(e.subject)}</strong> — ${days < 0 ? L('finished', 'முடிந்தது') : days === 0 ? L('exam today!', 'இன்று தேர்வு!') : `${days} ${L('days left', 'நாட்கள் உள்ளன')}`}
        <span class="badge">${L('Syllabus', 'பாடத்திட்டம்')} ${e.syllabus_percent}%</span></p>
        <div class="progressbar"><i style="width:${e.syllabus_percent}%"></i></div>`;
    }).join('')}</div>` : ''}
    ${d.weakTopics.length ? `<div class="card"><h3>${L('Weak topics — practise again', 'பலவீனமான தலைப்புகள் — மீண்டும் பயிற்சி செய்யவும்')}</h3>
      ${d.weakTopics.map((w) => `<p><a href="#/note/${esc(w.subjectSlug)}/${esc(w.topicSlug)}">${esc(w.subjectName)}: ${esc(w.title)}</a>
        <span class="badge hard">${L('Quiz', 'வினாடி வினா')} ${w.best_score}%</span></p>`).join('')}</div>` : ''}
    ${dailyCards(d)}`;
}
function dailyCards(d) {
  return `
    ${d.dailyProblem ? `<div class="card"><h3>${icon('zap')} ${L('Daily coding challenge', 'தினசரி நிரலாக்கச் சவால்')}</h3>
      <p><strong>${esc(d.dailyProblem.title)}</strong> <span class="badge">${esc(d.dailyProblem.language)}</span>
      <span class="badge ${esc(d.dailyProblem.difficulty.toLowerCase())}">${esc(d.dailyProblem.difficulty)}</span></p>
      <p class="muted small">${esc(d.dailyProblem.statement || '')}</p>
      <a class="btn" href="#/problem/${esc(d.dailyProblem.id)}">${L('Start challenge', 'சவாலைத் தொடங்கவும்')}</a></div>` : ''}
    ${d.dailySentences && d.dailySentences.length ? `<div class="card"><h3>${icon('mic')} ${L("Today's English sentences", 'இன்றைய ஆங்கில வாக்கியங்கள்')}</h3>
      ${d.dailySentences.map((s) => `<div class="sentence"><div>${esc(s.tamil)}</div>
        <strong>${esc(s.english)}</strong>
        <button class="mini-btn" data-speak="${esc(s.english)}">${icon('volume')} ${L('Listen', 'கேட்கவும்')}</button></div>`).join('')}
      <div class="btn-row"><a class="btn btn-outline" href="#/english">${L('Full English practice', 'முழு ஆங்கிலப் பயிற்சி')}</a></div></div>` : ''}`;
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-speak]');
  if (btn) speak(btn.dataset.speak);
});

/* ---------------- Notes library ---------------- */
const NOTES_CACHE_KEY = 'pn-subjects-cache-v1';
function readNotesCache() {
  try {
    const raw = localStorage.getItem(NOTES_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.subjects)) return null;
    return parsed;
  } catch { return null; }
}
async function getSubjects() {
  // Logged-in subjects carry personal progress: always fresh.
  if (state.user) {
    const d = await api('/api/subjects');
    state.subjects = d.subjects;
    return d.subjects;
  }
  const cached = readNotesCache();
  const fresh = api('/api/subjects').then((d) => {
    try {
      localStorage.setItem(NOTES_CACHE_KEY,
        JSON.stringify({ at: Date.now(), subjects: d.subjects }));
    } catch { /* storage full: cache is optional */ }
    if (!state.user) state.subjects = d.subjects;
    return d.subjects;
  });
  if (cached && Date.now() - cached.at < 24 * 3600 * 1000) {
    state.subjects = cached.subjects;
    fresh.catch(() => {}); // background refresh; stale copy already shown
    return cached.subjects;
  }
  return fresh;
}
async function viewNotes() {
  setActiveNav('notes'); loading(L('Loading notes…', 'குறிப்புகள் ஏற்றப்படுகிறது…'));
  const subjects = await getSubjects();
  const totalNotes = subjects.reduce((n, s) => n + s.topicCount, 0);
  $app.innerHTML = `
    <h1>${L('Real Notes Library', 'உண்மையான குறிப்புகள் நூலகம்')}</h1>
    <p class="muted">${subjects.length} ${L('subjects', 'பாடங்கள்')} · ${totalNotes} ${L('exam-ready notes. Read everything inside the app — no Google search needed.', 'தேர்வுக்குத் தயாரான குறிப்புகள். அனைத்தையும் செயலிக்குள்ளேயே படிக்கலாம் — Google தேடல் தேவையில்லை.')}</p>
    <div class="searchbox card">
      <label for="noteSearch">${L('Search for a note', 'குறிப்பைத் தேடவும்')}</label>
      <input id="noteSearch" type="search" placeholder="${L('e.g. pointer, normalization, percentage…', 'எ.கா. pointer, normalization, percentage…')}" autocomplete="off">
      <div id="searchResults" class="search-results"></div>
    </div>
    <div class="chip-row">
      <a class="chip" href="#/my-notes">${L('My own notes', 'எனது சொந்தக் குறிப்புகள்')}</a>
      <a class="chip" href="#/bookmarks">${L('Bookmarks', 'புத்தகக் குறிகள்')}</a>
    </div>
    <div class="grid">
      ${subjects.map((s) => `
        <a class="subject-card" href="#/subject/${esc(s.slug)}">
          <div class="subject-head">
            <span class="subject-icon">${icon(s.icon)}</span>
            <div><h3>${esc(s.name)}</h3><p class="muted small">${esc(s.description)}</p></div>
          </div>
          <p class="small muted" style="margin-top:10px">${s.topicCount} ${L('topics', 'தலைப்புகள்')}${state.user ? ` · ${s.completedCount} ${L('completed', 'முடித்தவை')}` : ''}</p>
          ${state.user ? `<div class="progressbar"><i style="width:${s.topicCount ? Math.round(s.completedCount / s.topicCount * 100) : 0}%"></i></div>` : ''}
        </a>`).join('')}
    </div>`;
  const input = document.getElementById('noteSearch');
  let timer = null;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = input.value.trim();
      const box = document.getElementById('searchResults');
      if (!q) { box.innerHTML = ''; return; }
      try {
        const d = await api(`/api/notes/search?q=${encodeURIComponent(q)}`);
        box.innerHTML = d.results.length
          ? d.results.map((r) => `<a class="topic-link" href="#/note/${esc(r.subjectSlug)}/${esc(r.topicSlug)}">
              <span class="grow"><strong>${esc(r.title)}</strong><div class="small muted">${esc(r.subjectName)}</div></span></a>`).join('')
          : `<p class="muted small">${L('No note found for that word. Try another word, or request the note through Feedback.', 'அந்தச் சொல்லுக்குக் குறிப்பு கிடைக்கவில்லை. வேறு சொல்லை முயற்சிக்கவும், அல்லது கருத்துப் பக்கத்தில் குறிப்பைக் கேட்கவும்.')}</p>`;
      } catch (err) { box.innerHTML = `<p class="small">${esc(err.message)}</p>`; }
    }, 300);
  });
}
async function viewSubject(slug) {
  setActiveNav('notes'); loading(L('Loading topics…', 'தலைப்புகள் ஏற்றப்படுகிறது…'));
  const subjects = state.subjects || await getSubjects();
  const s = subjects.find((x) => x.slug === slug);
  if (!s) { errorView(new Error(L('Subject not found.', 'பாடம் கிடைக்கவில்லை.')), '#/notes'); return; }
  $app.innerHTML = `
    <p><a href="#/notes">← ${L('All subjects', 'அனைத்துப் பாடங்களும்')}</a></p>
    <h1>${esc(s.name)}</h1><p class="muted">${esc(s.description)}</p>
    <div class="card">
      ${s.topics.map((t) => `
        <a class="topic-link" href="#/note/${esc(s.slug)}/${esc(t.slug)}">
          <span class="mark ${t.completed ? 'done' : ''}">${t.completed ? icon('check') : ''}</span>
          <span class="grow"><strong>${esc(t.title)}</strong>
            ${t.source === 'teacher' ? `<span class="badge">${L('Teacher note', 'ஆசிரியர் குறிப்பு')}</span>` : ''}
            ${t.bestScore != null ? `<div class="small muted">${L('Best quiz score:', 'சிறந்த வினாடி வினா மதிப்பெண்:')} ${t.bestScore}%</div>` : ''}
          </span>
          ${t.bookmarked ? `<span aria-label="${L('Bookmarked', 'புத்தகக் குறி வைக்கப்பட்டது')}">${icon('bookmark')}</span>` : ''}
        </a>`).join('')}
    </div>`;
}
async function viewNote(subjectSlug, topicSlug) {
  setActiveNav('notes'); loading(L('Loading note…', 'குறிப்பு ஏற்றப்படுகிறது…'));
  const noteCacheKey = `pn-note-v1:${subjectSlug}/${topicSlug}`;
  let d = null;
  if (!state.user) {
    try {
      const cached = JSON.parse(localStorage.getItem(noteCacheKey) || 'null');
      if (cached && cached.note && Date.now() - cached.at < 24 * 3600 * 1000) {
        d = { subject: cached.subject, note: cached.note, progress: null };
        api(`/api/notes/${encodeURIComponent(subjectSlug)}/${encodeURIComponent(topicSlug)}`)
          .then((fresh) => {
            try {
              localStorage.setItem(noteCacheKey, JSON.stringify(
                { at: Date.now(), subject: fresh.subject, note: fresh.note }));
            } catch { /* optional */ }
          }).catch(() => {});
      }
    } catch { d = null; }
  }
  if (!d) {
    d = await api(`/api/notes/${encodeURIComponent(subjectSlug)}/${encodeURIComponent(topicSlug)}`);
    if (!state.user) {
      try {
        localStorage.setItem(noteCacheKey, JSON.stringify(
          { at: Date.now(), subject: d.subject, note: d.note }));
      } catch { /* optional */ }
    }
  }
  const n = d.note; const p = d.progress || {};
  $app.innerHTML = `
    <p><a href="#/subject/${esc(d.subject.slug)}">← ${esc(d.subject.name)}</a></p>
    <article class="card note-body" id="noteArticle">
      <h1>${esc(n.title)}</h1>
      <p class="muted small">${esc(d.subject.name)}${n.source === 'teacher' ? ` · ${L('Teacher note', 'ஆசிரியர் குறிப்பு')}` : ''}</p>
      <p>${esc(n.intro)}</p>
      ${n.tamil ? `<div class="tamil-box${LANG === 'ta' ? ' tamil-box-prominent' : ''}"><strong>${L('Understand in Tamil:', 'தமிழில் புரிந்துகொள்ளுங்கள்:')}</strong><br>${esc(n.tamil)}</div>` : ''}
      <h2>${L('Key points', 'முக்கிய புள்ளிகள்')}</h2>
      <ul class="keypoints">${(n.keyPoints || []).map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
      ${n.example ? `<h2>${L('Example', 'எடுத்துக்காட்டு')}</h2><pre class="code">${esc(n.example)}</pre>` : ''}
      ${(n.examPoints || []).length ? `<h2>${L('Important for exams', 'தேர்வுக்கு முக்கியமானவை')}</h2>
        <ul class="exam-list">${n.examPoints.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
    </article>
    <div class="btn-row">
      ${state.user ? `
        <button class="btn ${p.completed ? 'btn-ghost' : ''}" id="completeBtn">${icon('check')} ${p.completed ? L('Completed', 'முடித்துவிட்டேன்') : L('Mark complete (+10 XP)', 'முடித்ததாகக் குறிக்கவும் (+10 XP)')}</button>
        <button class="btn btn-outline" id="bookmarkBtn">${icon('bookmark')} ${p.bookmarked ? L('Bookmarked', 'புத்தகக் குறி வைக்கப்பட்டது') : L('Bookmark', 'புத்தகக் குறி')}</button>`
      : `<a class="btn" href="#/login">${L('Log in to save progress', 'முன்னேற்றத்தைச் சேமிக்க உள்நுழையவும்')}</a>`}
      ${(n.mcqs || []).length ? `<a class="btn btn-outline" href="#/flashcards/${esc(subjectSlug)}/${esc(topicSlug)}">${L('Flashcards', 'நினைவு அட்டைகள்')}</a>
      <a class="btn btn-outline" href="#/quiz/${esc(subjectSlug)}/${esc(topicSlug)}">${L('Quiz', 'வினாடி வினா')} (${n.mcqs.length} ${L('questions', 'கேள்விகள்')})</a>` : ''}
      <button class="btn btn-ghost" id="printBtn">${icon('printer')} ${L('Print / Download PDF', 'அச்சிடவும் / PDF பதிவிறக்கவும்')}</button>
    </div>`;
  document.getElementById('printBtn').addEventListener('click', () => window.print());
  if (state.user) {
    let bookmarked = !!p.bookmarked; let completed = !!p.completed;
    document.getElementById('bookmarkBtn').addEventListener('click', async (e) => {
      e.currentTarget.disabled = true;
      try {
        bookmarked = !bookmarked;
        await api(`/api/notes/${subjectSlug}/${topicSlug}/progress`, { method: 'POST', body: { bookmarked } });
        toast(bookmarked ? L('Bookmarked.', 'புத்தகக் குறி வைக்கப்பட்டது.') : L('Bookmark removed.', 'புத்தகக் குறி நீக்கப்பட்டது.'));
        viewNote(subjectSlug, topicSlug);
      } catch (err) { toast(err.message); e.currentTarget.disabled = false; }
    });
    document.getElementById('completeBtn').addEventListener('click', async (e) => {
      if (completed) { toast(L('Already completed. Try the quiz.', 'ஏற்கனவே முடித்துவிட்டீர்கள். வினாடி வினாவை முயற்சிக்கவும்.')); return; }
      e.currentTarget.disabled = true;
      try {
        const r = await api(`/api/notes/${subjectSlug}/${topicSlug}/progress`, { method: 'POST', body: { completed: true } });
        toast(r.xpAwarded ? `${L('Great!', 'அருமை!')} +${r.xpAwarded} XP` : L('Saved as completed.', 'முடித்ததாகச் சேமிக்கப்பட்டது.'));
        state.subjects = null;
        viewNote(subjectSlug, topicSlug);
      } catch (err) { toast(err.message); e.currentTarget.disabled = false; }
    });
  }
}
async function viewFlashcards(subjectSlug, topicSlug) {
  setActiveNav('notes'); loading(L('Loading flashcards…', 'நினைவு அட்டைகள் ஏற்றப்படுகிறது…'));
  const d = await api(`/api/notes/${encodeURIComponent(subjectSlug)}/${encodeURIComponent(topicSlug)}`);
  const cards = (d.note.keyPoints || []).map((k, i) => ({
    front: L(`${d.note.title} — what is point ${i + 1}?`, `${d.note.title} — புள்ளி ${i + 1} என்ன?`), back: k,
  }));
  if (!cards.length) { errorView(new Error(L('This note has no flashcards.', 'இந்தக் குறிப்புக்கு நினைவு அட்டைகள் இல்லை.')), '#/notes'); return; }
  let idx = 0; let flipped = false;
  function render() {
    $app.innerHTML = `
      <p><a href="#/note/${esc(subjectSlug)}/${esc(topicSlug)}">← ${L('Back to note', 'குறிப்புக்குத் திரும்பவும்')}</a></p>
      <h1>${L('Flashcards', 'நினைவு அட்டைகள்')}</h1><p class="muted">${esc(d.note.title)} · ${L('Card', 'அட்டை')} ${idx + 1}/${cards.length} · ${L('Tap the card to see the answer', 'பதிலைப் பார்க்க அட்டையைத் தட்டவும்')}</p>
      <div class="card flashcard" id="flashCard" role="button" tabindex="0" aria-label="${L('Flashcard, tap to flip', 'நினைவு அட்டை, திருப்பத் தட்டவும்')}">
        <div>${flipped ? esc(cards[idx].back) : `<strong>${esc(cards[idx].front)}</strong><p class="muted small">${L('Tap to see the answer', 'பதிலைப் பார்க்கத் தட்டவும்')}</p>`}</div>
      </div>
      <div class="btn-row" style="justify-content:space-between">
        <button class="btn btn-ghost" id="prevCard" ${idx === 0 ? 'disabled' : ''}>← ${L('Previous', 'முந்தையது')}</button>
        <button class="btn" id="nextCard">${idx === cards.length - 1 ? L('Go to quiz', 'வினாடி வினாவுக்குச் செல்லவும்') : L('Next card →', 'அடுத்த அட்டை →')}</button>
      </div>`;
    const flip = () => { flipped = !flipped; render(); };
    document.getElementById('flashCard').addEventListener('click', flip);
    document.getElementById('flashCard').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') flip(); });
    document.getElementById('prevCard').addEventListener('click', () => { idx -= 1; flipped = false; render(); });
    document.getElementById('nextCard').addEventListener('click', () => {
      if (idx === cards.length - 1) location.hash = `#/quiz/${subjectSlug}/${topicSlug}`;
      else { idx += 1; flipped = false; render(); }
    });
  }
  render();
}
async function viewQuiz(subjectSlug, topicSlug) {
  setActiveNav('notes');
  if (!state.user) { needLogin(`#/quiz/${subjectSlug}/${topicSlug}`); return; }
  loading(L('Loading quiz…', 'வினாடி வினா ஏற்றப்படுகிறது…'));
  const d = await api(`/api/notes/${encodeURIComponent(subjectSlug)}/${encodeURIComponent(topicSlug)}`);
  const mcqs = d.note.mcqs || [];
  if (!mcqs.length) { errorView(new Error(L('This note has no quiz.', 'இந்தக் குறிப்புக்கு வினாடி வினா இல்லை.')), '#/notes'); return; }
  const answers = new Array(mcqs.length).fill(-1);
  $app.innerHTML = `
    <p><a href="#/note/${esc(subjectSlug)}/${esc(topicSlug)}">← ${L('Back to note', 'குறிப்புக்குத் திரும்பவும்')}</a></p>
    <h1>${L('Quiz:', 'வினாடி வினா:')} ${esc(d.note.title)}</h1>
    <p class="muted">${L('Each correct answer gives +5 XP. Weak topics appear automatically in your progress.', 'ஒவ்வொரு சரியான பதிலுக்கும் +5 XP. பலவீனமான தலைப்புகள் உங்கள் முன்னேற்றத்தில் தானாகவே வரும்.')}</p>
    <form id="quizForm">
      ${mcqs.map((m, i) => `
        <div class="card"><strong>${i + 1}. ${esc(m.q)}</strong>
          ${m.options.map((o, j) => `
            <button type="button" class="quiz-option" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join('')}
          <div class="small" id="review-${i}"></div>
        </div>`).join('')}
      <div class="error-box" id="quizError" hidden></div>
      <button class="btn btn-block" type="submit" id="quizSubmit">${L('Submit answers', 'பதில்களைச் சமர்ப்பிக்கவும்')}</button>
      <div id="quizResult"></div>
    </form>`;
  $app.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = Number(btn.dataset.q);
      answers[q] = Number(btn.dataset.o);
      $app.querySelectorAll(`.quiz-option[data-q="${q}"]`).forEach((b) => b.classList.toggle('selected', b === btn));
    });
  });
  document.getElementById('quizForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('quizError');
    if (answers.some((a) => a < 0)) {
      errBox.textContent = L('Please select an answer for every question.', 'ஒவ்வொரு கேள்விக்கும் ஒரு பதிலைத் தேர்ந்தெடுக்கவும்.');
      errBox.hidden = false; return;
    }
    errBox.hidden = true;
    const submit = document.getElementById('quizSubmit');
    submit.disabled = true; submit.textContent = L('Checking…', 'சரிபார்க்கிறது…');
    try {
      const r = await api(`/api/notes/${subjectSlug}/${topicSlug}/quiz`, { method: 'POST', body: { answers } });
      r.review.forEach((rev, i) => {
        $app.querySelectorAll(`.quiz-option[data-q="${i}"]`).forEach((b) => {
          const o = Number(b.dataset.o);
          if (o === rev.answer) b.classList.add('correct');
          else if (o === answers[i]) b.classList.add('wrong');
          b.disabled = true;
        });
        document.getElementById(`review-${i}`).innerHTML =
          `<p>${rev.correct ? `<strong style="color:var(--success)">${L('Correct.', 'சரி.')}</strong>` : `<strong style="color:var(--danger)">${L('Wrong.', 'தவறு.')}</strong>`} ${esc(rev.explain)}</p>`;
      });
      document.getElementById('quizResult').innerHTML = `
        <div class="${r.score >= 66 ? 'result-ok' : 'result-bad'}" style="margin-top:14px">
          <strong>${L('Score:', 'மதிப்பெண்:')} ${r.correct}/${r.total} (${r.score}%)</strong>
          ${r.xpAwarded ? ` · +${r.xpAwarded} XP` : ''}
          <p class="small">${r.score === 100 ? L('Perfect! Move to the next topic.', 'முழு மதிப்பெண்! அடுத்த தலைப்புக்குச் செல்லவும்.') : L('Read the note again, look at the flashcards, and try the quiz once more.', 'குறிப்பை மீண்டும் படித்து, நினைவு அட்டைகளைப் பார்த்து, வினாடி வினாவை மீண்டும் முயற்சிக்கவும்.')}</p>
        </div>
        <div class="btn-row"><a class="btn" href="#/subject/${esc(subjectSlug)}">${L('Next topic', 'அடுத்த தலைப்பு')}</a>
        <a class="btn btn-outline" href="#/progress">${L('View progress', 'முன்னேற்றத்தைப் பார்க்கவும்')}</a></div>`;
      submit.hidden = true;
      state.subjects = null;
    } catch (err) {
      errBox.textContent = err.message; errBox.hidden = false;
      submit.disabled = false; submit.textContent = L('Submit answers', 'பதில்களைச் சமர்ப்பிக்கவும்');
    }
  });
}
async function viewBookmarks() {
  setActiveNav('notes');
  if (!state.user) { needLogin('#/bookmarks'); return; }
  loading(L('Loading bookmarks…', 'புத்தகக் குறிகள் ஏற்றப்படுகிறது…'));
  const subjects = await getSubjects();
  const rows = [];
  for (const s of subjects) for (const t of s.topics) {
    if (t.bookmarked) rows.push({ s, t });
  }
  $app.innerHTML = `<h1>${L('Bookmarks', 'புத்தகக் குறிகள்')}</h1>
    <div class="card">${rows.length ? rows.map(({ s, t }) => `
      <a class="topic-link" href="#/note/${esc(s.slug)}/${esc(t.slug)}">
        <span class="grow"><strong>${esc(t.title)}</strong><div class="small muted">${esc(s.name)}</div></span></a>`).join('')
      : `<div class="empty">${L('No bookmarks yet. Open a note and press the Bookmark button.', 'இன்னும் புத்தகக் குறிகள் இல்லை. ஒரு குறிப்பைத் திறந்து புத்தகக் குறி பொத்தானை அழுத்தவும்.')}</div>`}</div>`;
}
async function viewMyNotes() {
  setActiveNav('notes');
  if (!state.user) { needLogin('#/my-notes'); return; }
  loading(L('Loading my notes…', 'எனது குறிப்புகள் ஏற்றப்படுகிறது…'));
  const d = await api('/api/my-notes');
  $app.innerHTML = `
    <h1>${L('My own notes', 'எனது சொந்தக் குறிப்புகள்')}</h1>
    <p class="muted">${L('Points your teacher said in class and your own revision notes — saved privately, only you can see them.', 'வகுப்பில் ஆசிரியர் சொன்ன புள்ளிகளும் உங்கள் சொந்த மீள்பார்வைக் குறிப்புகளும் — தனிப்பட்ட முறையில் சேமிக்கப்படும், நீங்கள் மட்டுமே பார்க்க முடியும்.')}</p>
    <form class="card" id="ownNoteForm">
      <h3>${L('Add a new note', 'புதிய குறிப்பைச் சேர்க்கவும்')}</h3>
      <label for="ownTitle">${L('Title', 'தலைப்பு')}</label><input id="ownTitle" maxlength="160" required placeholder="${L('e.g. DBMS Unit 2 important points', 'எ.கா. DBMS அலகு 2 முக்கிய புள்ளிகள்')}">
      <label for="ownSubject">${L('Subject', 'பாடம்')}</label><input id="ownSubject" maxlength="80" placeholder="${L('e.g. DBMS', 'எ.கா. DBMS')}">
      <label for="ownBody">${L('Note', 'குறிப்பு')}</label><textarea id="ownBody" maxlength="20000" required placeholder="${L('Type your note here…', 'உங்கள் குறிப்பை இங்கே தட்டச்சு செய்யவும்…')}"></textarea>
      <div class="error-box" id="ownError" hidden></div>
      <button class="btn btn-block" type="submit" style="margin-top:14px">${L('Save', 'சேமிக்கவும்')}</button>
    </form>
    <div id="ownList">
      ${d.notes.length ? d.notes.map((n) => `
        <div class="card"><strong>${esc(n.title)}</strong>
          ${n.subject ? `<span class="badge">${esc(n.subject)}</span>` : ''}
          <p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(n.body)}</p>
          <div class="btn-row">
            <button class="mini-btn" data-edit-note="${esc(n.id)}">${L('Edit', 'திருத்தவும்')}</button>
            <button class="mini-btn" data-delete-note="${esc(n.id)}">${icon('trash')} ${L('Delete', 'அழிக்கவும்')}</button>
          </div></div>`).join('')
        : `<div class="card empty">${L('No notes of your own yet. Add your first note in the form above.', 'இன்னும் சொந்தக் குறிப்புகள் இல்லை. மேலே உள்ள படிவத்தில் உங்கள் முதல் குறிப்பைச் சேர்க்கவும்.')}</div>`}
    </div>`;
  document.getElementById('ownNoteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      await api('/api/my-notes', { method: 'POST', body: {
        title: document.getElementById('ownTitle').value,
        subject: document.getElementById('ownSubject').value,
        body: document.getElementById('ownBody').value,
      } });
      toast(L('Note saved.', 'குறிப்பு சேமிக்கப்பட்டது.'));
      viewMyNotes();
    } catch (err) {
      const box = document.getElementById('ownError');
      box.textContent = err.message; box.hidden = false; btn.disabled = false;
    }
  });
  $app.querySelectorAll('[data-delete-note]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(L('Delete this note?', 'இந்தக் குறிப்பை அழிக்கவா?'))) return;
      try { await api(`/api/my-notes/${btn.dataset.deleteNote}`, { method: 'DELETE' }); toast(L('Deleted.', 'அழிக்கப்பட்டது.')); viewMyNotes(); }
      catch (err) { toast(err.message); }
    });
  });
  $app.querySelectorAll('[data-edit-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const note = d.notes.find((n) => n.id === btn.dataset.editNote);
      if (!note) return;
      document.getElementById('ownTitle').value = note.title;
      document.getElementById('ownSubject').value = note.subject || '';
      document.getElementById('ownBody').value = note.body;
      const form = document.getElementById('ownNoteForm');
      form.querySelector('h3').textContent = L('Edit note', 'குறிப்பைத் திருத்தவும்');
      form.onsubmit = async (e) => {
        e.preventDefault();
        try {
          await api(`/api/my-notes/${note.id}`, { method: 'PATCH', body: {
            title: document.getElementById('ownTitle').value,
            subject: document.getElementById('ownSubject').value,
            body: document.getElementById('ownBody').value,
          } });
          toast(L('Note updated.', 'குறிப்பு புதுப்பிக்கப்பட்டது.'));
          viewMyNotes();
        } catch (err) { toast(err.message); }
      };
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ---------------- Study plan + focus + exams ---------------- */
let focusTimer = null;
async function viewPlan(sub) {
  setActiveNav('plan');
  if (!state.user) { needLogin('#/plan'); return; }
  loading(L('Loading plan…', 'திட்டம் ஏற்றப்படுகிறது…'));
  const [tasksD, examsD] = await Promise.all([api('/api/tasks'), api('/api/exams')]);
  $app.innerHTML = `
    <h1>${L('Study Plan', 'படிப்புத் திட்டம்')}</h1>
    <div class="card" id="focusCard">
      <h3>${icon('timer')} ${L('Focus timer', 'கவன நேரங்காட்டி')}</h3>
      <p class="muted small">${L('Keep your phone aside and study just one subject. You earn XP when the timer finishes.', 'தொலைபேசியை ஒதுக்கி வைத்து ஒரே ஒரு பாடத்தைப் படிக்கவும். நேரம் முடிந்ததும் XP கிடைக்கும்.')}</p>
      <div class="timer-display" id="timerDisplay">25:00</div>
      <div class="chip-row" style="justify-content:center" id="timerChips">
        ${[5, 10, 15, 25, 50].map((m) => `<button class="chip ${m === 25 ? 'active' : ''}" data-min="${m}">${m} ${L('min', 'நிமிடம்')}</button>`).join('')}
      </div>
      <label for="focusSubject">${L('Subject (optional)', 'பாடம் (விருப்பம்)')}</label>
      <input id="focusSubject" maxlength="80" placeholder="${L('e.g. DBMS', 'எ.கா. DBMS')}">
      <div class="btn-row" style="justify-content:center">
        <button class="btn" id="timerStart">${icon('play')} ${L('Start', 'தொடங்கவும்')}</button>
        <button class="btn btn-ghost" id="timerReset">${L('Reset', 'மீட்டமைக்கவும்')}</button>
      </div>
      <p class="small muted center" id="timerStatus"></p>
    </div>
    <form class="card" id="taskForm">
      <h3>${L('Add a task', 'பணியைச் சேர்க்கவும்')}</h3>
      <label for="taskTitle">${L('What do you want to study?', 'என்ன படிக்க வேண்டும்?')}</label>
      <input id="taskTitle" maxlength="160" required placeholder="${L('e.g. DBMS normalization revision', 'எ.கா. DBMS normalization மீள்பார்வை')}">
      <label for="taskSubject">${L('Subject', 'பாடம்')}</label><input id="taskSubject" maxlength="80" placeholder="${L('e.g. DBMS', 'எ.கா. DBMS')}">
      <label for="taskDue">${L('Due date', 'கடைசி நாள்')}</label><input id="taskDue" type="date">
      <button class="btn btn-block" type="submit" style="margin-top:14px">${L('Add task', 'பணியைச் சேர்க்கவும்')}</button>
    </form>
    <div class="card"><h3>${L('My tasks', 'எனது பணிகள்')}</h3>
      ${tasksD.tasks.length ? tasksD.tasks.map((t) => `
        <div class="task ${t.done ? 'done' : ''}">
          <button class="check-btn ${t.done ? 'done' : ''}" data-task-toggle="${esc(t.id)}" data-done="${t.done ? '1' : '0'}" aria-label="${L('Mark task as done', 'பணி முடிந்ததாகக் குறிக்கவும்')}">${t.done ? icon('check') : ''}</button>
          <span class="grow"><span class="task-title">${esc(t.title)}</span>
            ${t.subject ? `<span class="badge">${esc(t.subject)}</span>` : ''}
            ${t.due_date ? `<div class="small muted">${L('Due:', 'கடைசி நாள்:')} ${esc(t.due_date)}${daysUntil(t.due_date) < 0 && !t.done ? ` (${L('late', 'தாமதம்')})` : ''}</div>` : ''}
          </span>
          <button class="mini-btn" data-task-delete="${esc(t.id)}" aria-label="${L('Delete task', 'பணியை அழிக்கவும்')}">${icon('trash')}</button>
        </div>`).join('')
        : `<div class="empty">${L('No tasks yet. Add what you want to study today above.', 'இன்னும் பணிகள் இல்லை. இன்று படிக்க வேண்டியதை மேலே சேர்க்கவும்.')}</div>`}
    </div>
    <form class="card" id="examForm">
      <h3>${L('Add an exam', 'தேர்வைச் சேர்க்கவும்')}</h3>
      <label for="examSubject">${L('Subject', 'பாடம்')}</label><input id="examSubject" maxlength="80" required placeholder="${L('e.g. Operating System', 'எ.கா. Operating System')}">
      <label for="examDate">${L('Exam date', 'தேர்வு நாள்')}</label><input id="examDate" type="date" required>
      <label for="examPct">${L('Syllabus completed %', 'முடித்த பாடத்திட்டம் %')}</label>
      <input id="examPct" type="number" min="0" max="100" value="0">
      <button class="btn btn-block" type="submit" style="margin-top:14px">${L('Save exam', 'தேர்வைச் சேமிக்கவும்')}</button>
    </form>
    <div class="card"><h3>${L('Exams and syllabus', 'தேர்வுகளும் பாடத்திட்டமும்')}</h3>
      ${examsD.exams.length ? examsD.exams.map((e) => {
        const days = daysUntil(e.exam_date);
        return `<div style="padding:10px 0;border-bottom:1px solid var(--border)">
          <strong>${esc(e.subject)}</strong> — ${esc(e.exam_date)}
          <span class="badge">${days < 0 ? L('finished', 'முடிந்தது') : days === 0 ? L('today!', 'இன்று!') : `${days} ${L('days', 'நாட்கள்')}`}</span>
          <div class="progressbar" style="margin:8px 0"><i style="width:${e.syllabus_percent}%"></i></div>
          <label class="small">${L('Syllabus', 'பாடத்திட்டம்')} ${e.syllabus_percent}% — ${L('move the slider to update', 'புதுப்பிக்க நகர்த்தியை நகர்த்தவும்')}</label>
          <input type="range" min="0" max="100" step="5" value="${e.syllabus_percent}" data-exam-pct="${esc(e.id)}">
          <button class="mini-btn" data-exam-delete="${esc(e.id)}">${icon('trash')} ${L('Delete', 'அழிக்கவும்')}</button>
        </div>`;
      }).join('') : `<div class="empty">${L('No exams added yet. Add an exam date to track the countdown and syllabus percentage.', 'இன்னும் தேர்வுகள் சேர்க்கப்படவில்லை. நாட்கணக்கையும் பாடத்திட்ட சதவீதத்தையும் கண்காணிக்க தேர்வு நாளைச் சேர்க்கவும்.')}</div>`}
    </div>`;
  if (sub === 'focus') document.getElementById('focusCard').scrollIntoView({ behavior: 'smooth' });
  // timer logic
  let minutes = 25; let remaining = 25 * 60; let running = false;
  const display = document.getElementById('timerDisplay');
  const status = document.getElementById('timerStatus');
  const fmt = () => {
    display.textContent = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  };
  const stopTimer = () => { if (focusTimer) clearInterval(focusTimer); focusTimer = null; running = false; };
  document.querySelectorAll('#timerChips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      stopTimer();
      minutes = Number(chip.dataset.min); remaining = minutes * 60; fmt();
      document.querySelectorAll('#timerChips .chip').forEach((c) => c.classList.toggle('active', c === chip));
      document.getElementById('timerStart').innerHTML = `${icon('play')} ${L('Start', 'தொடங்கவும்')}`;
      status.textContent = '';
    });
  });
  document.getElementById('timerStart').addEventListener('click', async (e) => {
    if (running) {
      stopTimer();
      e.currentTarget.innerHTML = `${icon('play')} ${L('Continue', 'தொடரவும்')}`;
      status.textContent = L('Paused. Press Continue when you are ready.', 'இடைநிறுத்தப்பட்டது. தயாரானதும் தொடரவும் என்பதை அழுத்தவும்.');
      return;
    }
    running = true;
    e.currentTarget.textContent = L('Pause', 'இடைநிறுத்தவும்');
    status.textContent = L('Stay focused… do not open another app.', 'கவனமாக இருக்கவும்… வேறு செயலியைத் திறக்க வேண்டாம்.');
    focusTimer = setInterval(async () => {
      remaining -= 1; fmt();
      if (remaining <= 0) {
        stopTimer();
        status.textContent = L('Finished! Great focus.', 'முடிந்தது! அருமையான கவனம்.');
        try {
          const r = await api('/api/focus', { method: 'POST', body: {
            minutes, subject: document.getElementById('focusSubject').value,
          } });
          toast(`${L('Focus complete!', 'கவனம் முடிந்தது!')} +${r.xpAwarded} XP · ${L('Total today', 'இன்று மொத்தம்')} ${r.focus.todayMinutes} ${L('min', 'நிமிடம்')}`);
        } catch (err) { toast(err.message); }
        remaining = minutes * 60; fmt();
        document.getElementById('timerStart').innerHTML = `${icon('play')} ${L('Start', 'தொடங்கவும்')}`;
      }
    }, 1000);
  });
  document.getElementById('timerReset').addEventListener('click', () => {
    stopTimer(); remaining = minutes * 60; fmt();
    document.getElementById('timerStart').innerHTML = `${icon('play')} ${L('Start', 'தொடங்கவும்')}`;
    status.textContent = '';
  });
  document.getElementById('taskForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api('/api/tasks', { method: 'POST', body: {
        title: document.getElementById('taskTitle').value,
        subject: document.getElementById('taskSubject').value,
        due_date: document.getElementById('taskDue').value || null,
      } });
      toast(L('Task added.', 'பணி சேர்க்கப்பட்டது.')); viewPlan();
    } catch (err) { toast(err.message); }
  });
  $app.querySelectorAll('[data-task-toggle]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        const r = await api(`/api/tasks/${btn.dataset.taskToggle}`, {
          method: 'PATCH', body: { done: btn.dataset.done !== '1' },
        });
        if (r.xpAwarded) toast(`${L('Task completed!', 'பணி முடிந்தது!')} +${r.xpAwarded} XP`);
        viewPlan();
      } catch (err) { toast(err.message); }
    });
  });
  $app.querySelectorAll('[data-task-delete]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try { await api(`/api/tasks/${btn.dataset.taskDelete}`, { method: 'DELETE' }); viewPlan(); }
      catch (err) { toast(err.message); }
    });
  });
  document.getElementById('examForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api('/api/exams', { method: 'POST', body: {
        subject: document.getElementById('examSubject').value,
        exam_date: document.getElementById('examDate').value,
        syllabus_percent: Number(document.getElementById('examPct').value || 0),
      } });
      toast(L('Exam saved.', 'தேர்வு சேமிக்கப்பட்டது.')); viewPlan();
    } catch (err) { toast(err.message); }
  });
  $app.querySelectorAll('[data-exam-pct]').forEach((range) => {
    range.addEventListener('change', async () => {
      try {
        await api(`/api/exams/${range.dataset.examPct}`, {
          method: 'PATCH', body: { syllabus_percent: Number(range.value) },
        });
        toast(`${L('Syllabus', 'பாடத்திட்டம்')} ${range.value}% ${L('saved.', 'சேமிக்கப்பட்டது.')}`); viewPlan();
      } catch (err) { toast(err.message); }
    });
  });
  $app.querySelectorAll('[data-exam-delete]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try { await api(`/api/exams/${btn.dataset.examDelete}`, { method: 'DELETE' }); viewPlan(); }
      catch (err) { toast(err.message); }
    });
  });
}

/* ---------------- Skills roadmaps ---------------- */
async function viewSkills() {
  setActiveNav('skills'); loading(L('Loading roadmaps…', 'வழித்தடங்கள் ஏற்றப்படுகிறது…'));
  const d = await api('/api/roadmaps');
  state.roadmaps = d;
  const prog = new Map(d.progress.map((p) => [`${p.track_slug}:${p.step_index}`, p]));
  $app.innerHTML = `
    <h1>${L('Skill Roadmaps', 'திறன் வழித்தடங்கள்')}</h1>
    <p class="muted">${L('Learn step by step. Tick each step when you finish it and add your project link as proof. +10 XP per step.', 'படிப்படியாகக் கற்றுக்கொள்ளவும். ஒவ்வொரு படியையும் முடித்ததும் குறித்து, உங்கள் திட்ட இணைப்பைச் சான்றாகச் சேர்க்கவும். ஒவ்வொரு படிக்கும் +10 XP.')}</p>
    ${d.roadmaps.map((r) => {
      const doneCount = r.steps.filter((_, i) => prog.get(`${r.slug}:${i}`)?.done).length;
      return `<div class="card">
        <h2 style="margin-top:0">${esc(r.name)}</h2>
        <p class="muted small">${esc(r.description)}</p>
        <p class="small"><strong>${doneCount}/${r.steps.length}</strong> ${L('steps completed', 'படிகள் முடிந்தவை')}</p>
        <div class="progressbar"><i style="width:${Math.round(doneCount / r.steps.length * 100)}%"></i></div>
        ${r.steps.map((step, i) => {
          const p = prog.get(`${r.slug}:${i}`) || {};
          return `<div class="task ${p.done ? 'done' : ''}">
            <button class="check-btn ${p.done ? 'done' : ''}" data-roadmap="${esc(r.slug)}" data-step="${i}" data-done="${p.done ? '1' : '0'}" aria-label="${L('Mark step as done', 'படி முடிந்ததாகக் குறிக்கவும்')}">${p.done ? icon('check') : ''}</button>
            <span class="grow"><span class="task-title"><strong>${i + 1}. ${esc(step.title)}</strong></span>
              <div class="small muted">${esc(step.detail)}</div>
              ${p.proof_link ? `<div class="small"><a href="${esc(p.proof_link)}" target="_blank" rel="noopener noreferrer">${L('My proof / project link', 'எனது சான்று / திட்ட இணைப்பு')}</a></div>` : ''}
              ${state.user ? `<div style="display:flex;gap:7px;margin-top:7px">
                <input placeholder="${L('Project/proof link (https://…)', 'திட்ட/சான்று இணைப்பு (https://…)')}" value="${esc(p.proof_link || '')}" id="proof-${esc(r.slug)}-${i}" style="min-height:44px">
                <button class="mini-btn" data-proof-save="${esc(r.slug)}:${i}">${L('Save', 'சேமிக்கவும்')}</button></div>` : ''}
            </span></div>`;
        }).join('')}
      </div>`;
    }).join('')}
    ${state.user ? '' : `<div class="card center"><p>${L('Log in to save your progress.', 'உங்கள் முன்னேற்றத்தைச் சேமிக்க உள்நுழையவும்.')}</p><a class="btn" href="#/login">${L('Log in', 'உள்நுழையவும்')}</a></div>`}`;
  $app.querySelectorAll('[data-roadmap]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!state.user) { needLogin('#/skills'); return; }
      try {
        const r = await api(`/api/roadmaps/${btn.dataset.roadmap}/step`, { method: 'POST', body: {
          step_index: Number(btn.dataset.step), done: btn.dataset.done !== '1',
        } });
        if (r.xpAwarded) toast(`${L('Step completed!', 'படி முடிந்தது!')} +${r.xpAwarded} XP`);
        viewSkills();
      } catch (err) { toast(err.message); }
    });
  });
  $app.querySelectorAll('[data-proof-save]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const [slug, idx] = btn.dataset.proofSave.split(':');
      try {
        await api(`/api/roadmaps/${slug}/step`, { method: 'POST', body: {
          step_index: Number(idx),
          proof_link: document.getElementById(`proof-${slug}-${idx}`).value,
        } });
        toast(L('Proof link saved.', 'சான்று இணைப்பு சேமிக்கப்பட்டது.')); viewSkills();
      } catch (err) { toast(err.message); }
    });
  });
}

/* ---------------- Coding practice ---------------- */
async function viewCoding() {
  setActiveNav('coding'); loading(L('Loading coding problems…', 'நிரலாக்கச் சிக்கல்கள் ஏற்றப்படுகிறது…'));
  const d = await api('/api/problems');
  state.problems = d;
  const langs = ['All', ...new Set(d.problems.map((p) => p.language))];
  let filter = 'All';
  function render() {
    const list = d.problems.filter((p) => filter === 'All' || p.language === filter);
    $app.innerHTML = `
      <h1>${L('Coding Practice', 'நிரலாக்கப் பயிற்சி')}</h1>
      <p class="muted">${L('Solve one problem every day. A correct solution gives +20 XP. JavaScript problems run right on your phone.', 'தினமும் ஒரு சிக்கலைத் தீர்க்கவும். சரியான தீர்வுக்கு +20 XP. JavaScript சிக்கல்கள் உங்கள் தொலைபேசியிலேயே இயங்கும்.')}</p>
      <div class="chip-row">${langs.map((l) => `<button class="chip ${l === filter ? 'active' : ''}" data-lang="${esc(l)}">${l === 'All' ? L('All', 'அனைத்தும்') : esc(l)}</button>`).join('')}</div>
      <div class="card">
        ${list.map((p) => `
          <a class="topic-link" href="#/problem/${esc(p.id)}">
            <span class="mark ${p.solved ? 'done' : ''}">${p.solved ? icon('check') : ''}</span>
            <span class="grow"><strong>${esc(p.title)}</strong>
              ${p.id === d.dailyProblemId ? `<span class="badge">${L("Today's challenge", 'இன்றைய சவால்')}</span>` : ''}
              <div class="small muted">${esc(p.language)}${p.attempts ? ` · ${p.attempts} ${L('attempts', 'முயற்சிகள்')}` : ''}</div>
            </span>
            <span class="badge ${esc(p.difficulty.toLowerCase())}">${esc(p.difficulty)}</span>
          </a>`).join('') || `<div class="empty">${L('No problems in this language.', 'இந்த மொழியில் சிக்கல்கள் இல்லை.')}</div>`}
      </div>`;
    $app.querySelectorAll('[data-lang]').forEach((chip) => {
      chip.addEventListener('click', () => { filter = chip.dataset.lang; render(); });
    });
  }
  render();
}
function runJsTests(code, tests) {
  // Sandboxed iframe: allow-scripts only, opaque origin — student code cannot
  // touch the app, cookies or storage. Results come back via postMessage.
  return new Promise((resolve) => {
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.style.display = 'none';
    const nonce = Math.random().toString(36).slice(2);
    const timer = setTimeout(() => { cleanup(); resolve({ timeout: true, results: tests.map(() => false) }); }, 5000);
    function cleanup() { clearTimeout(timer); window.removeEventListener('message', onMsg); frame.remove(); }
    function onMsg(e) {
      if (!e.data || e.data.nonce !== nonce) return;
      cleanup();
      resolve(e.data);
    }
    window.addEventListener('message', onMsg);
    const harness = `
      const tests = ${JSON.stringify(tests)};
      const results = []; const logs = [];
      const origLog = console.log;
      console.log = (...a) => { logs.push(a.map(String).join(' ')); };
      try {
        ${code}
        for (const t of tests) {
          try {
            const got = eval(t.call);
            results.push(JSON.stringify(got) === JSON.stringify(t.expected));
          } catch (err) { results.push(false); logs.push(String(err && err.message || err)); }
        }
      } catch (err) {
        while (results.length < tests.length) results.push(false);
        logs.push('Error: ' + String(err && err.message || err));
      }
      parent.postMessage({ nonce: ${JSON.stringify(nonce)}, results, logs }, '*');`;
    frame.srcdoc = `<!DOCTYPE html><script>${harness.replace(/<\/script>/gi, '<\\/script>')}<\/script>`;
    document.body.appendChild(frame);
  });
}
async function viewProblem(id) {
  setActiveNav('coding'); loading(L('Loading problem…', 'சிக்கல் ஏற்றப்படுகிறது…'));
  const d = await api(`/api/problems/${encodeURIComponent(id)}`);
  const p = d.problem;
  $app.innerHTML = `
    <p><a href="#/coding">← ${L('All problems', 'அனைத்துச் சிக்கல்களும்')}</a></p>
    <h1>${esc(p.title)}</h1>
    <p><span class="badge">${esc(p.language)}</span> <span class="badge ${esc(p.difficulty.toLowerCase())}">${esc(p.difficulty)}</span></p>
    <div class="card"><h3>${L('Problem', 'சிக்கல்')}</h3><p style="white-space:pre-wrap">${esc(p.statement)}</p>
      ${p.tests ? `<h3>${L('Test cases', 'சோதனை நிகழ்வுகள்')}</h3>${p.tests.map((t) => `<p class="small"><code>${esc(t.call)}</code> → <code>${esc(JSON.stringify(t.expected))}</code></p>`).join('')}` : ''}
      <button class="mini-btn" id="hintBtn">${L('Show hint', 'குறிப்பைக் காட்டவும்')}</button>
      <p class="small" id="hintText" hidden>${esc(p.hint || '')}</p>
    </div>
    <label for="codeEditor">${L('Your code', 'உங்கள் நிரல்')}</label>
    <textarea class="code-editor" id="codeEditor" spellcheck="false">${esc(p.starter || '')}</textarea>
    <div class="btn-row">
      <button class="btn" id="submitCode">${icon('play')} ${p.checkType === 'js' ? L('Run and check', 'இயக்கிச் சரிபார்க்கவும்') : L('Check', 'சரிபார்க்கவும்')}</button>
      <button class="btn btn-ghost" id="solutionBtn">${L('Show solution', 'தீர்வைக் காட்டவும்')}</button>
    </div>
    <div id="codeResult"></div>
    <div id="solutionBox"></div>`;
  document.getElementById('hintBtn').addEventListener('click', () => {
    document.getElementById('hintText').hidden = false;
  });
  document.getElementById('submitCode').addEventListener('click', async (e) => {
    if (!state.user) { needLogin(`#/problem/${id}`); return; }
    const code = document.getElementById('codeEditor').value;
    const btn = e.currentTarget;
    btn.disabled = true; btn.textContent = L('Checking…', 'சரிபார்க்கிறது…');
    const resultBox = document.getElementById('codeResult');
    try {
      let results;
      if (p.checkType === 'js') {
        const run = await runJsTests(code, p.tests || []);
        results = run.results;
        if (run.timeout) resultBox.innerHTML = `<div class="result-bad">${L('Your code is running for too long (infinite loop?). Check your loop condition.', 'உங்கள் நிரல் மிக நீண்ட நேரம் இயங்குகிறது (முடிவில்லா சுழற்சியா?). உங்கள் சுழற்சி நிபந்தனையைச் சரிபார்க்கவும்.')}</div>`;
        else if (run.logs && run.logs.length) {
          resultBox.innerHTML = `<pre class="code">${esc(run.logs.join('\n'))}</pre>`;
        }
      }
      const r = await api(`/api/problems/${id}/submit`, { method: 'POST', body: { code, results } });
      resultBox.innerHTML += `
        <div class="${r.passed ? 'result-ok' : 'result-bad'}" style="margin-top:10px">
          <strong>${esc(r.message)}</strong>
          ${p.checkType === 'js' && results ? `<p class="small">${L('Tests:', 'சோதனைகள்:')} ${results.map((x, i) => `${L('Test', 'சோதனை')} ${i + 1} ${x ? L('pass', 'வெற்றி') : L('fail', 'தோல்வி')}`).join(' · ')}</p>` : ''}
          ${r.explain ? `<p class="small">${esc(r.explain)}</p>` : ''}
        </div>`;
      if (r.passed) state.problems = null;
    } catch (err) {
      resultBox.innerHTML = `<div class="error-box">${esc(err.message)}</div>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = `${icon('play')} ${p.checkType === 'js' ? L('Run and check', 'இயக்கிச் சரிபார்க்கவும்') : L('Check', 'சரிபார்க்கவும்')}`;
    }
  });
  document.getElementById('solutionBtn').addEventListener('click', async () => {
    if (!state.user) { needLogin(`#/problem/${id}`); return; }
    try {
      const r = await api(`/api/problems/${id}/solution`, { method: 'POST', body: {} });
      document.getElementById('solutionBox').innerHTML = `
        <div class="card"><h3>${L('Solution', 'தீர்வு')}</h3><pre class="code">${esc(r.solution)}</pre>
        <p>${esc(r.explain)}</p>
        <p class="small muted">${L('Read the solution and understand it, then type it again in your own code and submit.', 'தீர்வைப் படித்துப் புரிந்துகொண்டு, பிறகு உங்கள் சொந்த நிரலில் மீண்டும் தட்டச்சு செய்து சமர்ப்பிக்கவும்.')}</p></div>`;
    } catch (err) { toast(err.message); }
  });
}

/* ---------------- English ---------------- */
async function viewEnglish(tab = 'words') {
  setActiveNav('english'); loading(L('Loading English practice…', 'ஆங்கிலப் பயிற்சி ஏற்றப்படுகிறது…'));
  const d = await api('/api/english');
  state.english = d;
  const tabs = [['words', L('Words', 'சொற்கள்')], ['sentences', L('Sentences', 'வாக்கியங்கள்')], ['speaking', L('Speaking', 'பேச்சுப் பயிற்சி')], ['interview', L('Interview', 'நேர்காணல்')], ['quiz', L('Daily Quiz', 'தினசரி வினாடி வினா')]];
  $app.innerHTML = `
    <h1>${L('English Practice', 'ஆங்கிலப் பயிற்சி')}</h1>
    <p class="muted">${L('Ten minutes every day: words, sentences and speaking. Do not be afraid of mistakes — you learn English by speaking it.', 'தினமும் பத்து நிமிடங்கள்: சொற்கள், வாக்கியங்கள் மற்றும் பேச்சு. தவறுகளுக்கு அஞ்ச வேண்டாம் — பேசிப் பழகினால்தான் ஆங்கிலம் வரும்.')}</p>
    <div class="chip-row">${tabs.map(([k, label]) => `<a class="chip ${k === tab ? 'active' : ''}" href="#/english/${k}">${label}</a>`).join('')}</div>
    <div id="englishBody"></div>`;
  const body = document.getElementById('englishBody');
  if (tab === 'words') renderWords(body, d);
  else if (tab === 'sentences') renderSentences(body, d);
  else if (tab === 'speaking') renderSpeaking(body, d);
  else if (tab === 'interview') renderInterview(body, d);
  else renderEnglishQuiz(body, d);
}
function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function renderWords(body, d) {
  const words = d.words;
  let idx = Math.floor(Date.now() / 86400e3) % words.length;
  let flipped = false;
  function render() {
    const w = words[idx];
    body.innerHTML = `
      <div class="card word-card">
        <p class="muted small">${L('Word', 'சொல்')} ${idx + 1}/${words.length} · ${L('Tap the card to see the Tamil meaning', 'தமிழ்ப் பொருளைப் பார்க்க அட்டையைத் தட்டவும்')}</p>
        <div class="word">${esc(w.word)}</div>
        ${flipped ? `<p><strong>${esc(w.tamil)}</strong></p><p>${esc(w.meaning)}</p>
          <p class="muted">"${esc(w.example)}"</p>` : `<p class="muted">${L('Guess the meaning, then tap', 'பொருளை யூகித்து, பிறகு தட்டவும்')}</p>`}
        <div class="btn-row" style="justify-content:center">
          <button class="btn btn-outline" data-speak="${esc(w.word)}. ${esc(w.example)}">${icon('volume')} ${L('Listen', 'கேட்கவும்')}</button>
          <button class="btn" id="flipWord">${flipped ? L('Hide', 'மறைக்கவும்') : L('Show meaning', 'பொருளைக் காட்டவும்')}</button>
        </div>
      </div>
      <div class="btn-row" style="justify-content:space-between">
        <button class="btn btn-ghost" id="prevWord">← ${L('Previous', 'முந்தையது')}</button>
        <button class="btn" id="nextWord">${L('Next word →', 'அடுத்த சொல் →')}</button>
      </div>
      <div class="card"><h3>${L('All words', 'அனைத்துச் சொற்களும்')}</h3>
        ${words.map((x, i) => `<p><button class="mini-btn" data-word-idx="${i}">${esc(x.word)}</button>
          <span class="muted small">${esc(x.tamil)}</span></p>`).join('')}
      </div>`;
    document.getElementById('flipWord').addEventListener('click', () => { flipped = !flipped; render(); });
    document.getElementById('nextWord').addEventListener('click', () => { idx = (idx + 1) % words.length; flipped = false; render(); });
    document.getElementById('prevWord').addEventListener('click', () => { idx = (idx - 1 + words.length) % words.length; flipped = false; render(); });
    body.querySelectorAll('[data-word-idx]').forEach((b) => b.addEventListener('click', () => {
      idx = Number(b.dataset.wordIdx); flipped = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
  }
  render();
}
function renderSentences(body, d) {
  body.innerHTML = `
    <div class="card"><h3>${L('Tamil to English sentences', 'தமிழிலிருந்து ஆங்கில வாக்கியங்கள்')}</h3>
    <p class="muted small">${L('Press the Listen button and say it aloud the same way. Practise five sentences every day.', 'கேட்கவும் பொத்தானை அழுத்தி, அதே போலச் சத்தமாகச் சொல்லவும். தினமும் ஐந்து வாக்கியங்கள் பயிற்சி செய்யவும்.')}</p>
    ${d.sentences.map((s) => `
      <div class="sentence"><div>${esc(s.tamil)}</div>
        <strong>${esc(s.english)}</strong>
        <button class="mini-btn" data-speak="${esc(s.english)}">${icon('volume')} ${L('Listen', 'கேட்கவும்')}</button>
      </div>`).join('')}
    </div>`;
}
function renderSpeaking(body, d) {
  const hasRecognition = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  const items = shuffled(d.sentences).slice(0, 5);
  let idx = 0; let correct = 0;
  function render() {
    if (idx >= items.length) {
      body.innerHTML = `<div class="card center"><h3>${L('Speaking practice finished', 'பேச்சுப் பயிற்சி முடிந்தது')}</h3>
        <p>${L('Score:', 'மதிப்பெண்:')} <strong>${correct}/${items.length}</strong></p>
        <div class="btn-row" style="justify-content:center">
          <a class="btn" href="#/english/quiz">${L('Go to daily quiz', 'தினசரி வினாடி வினாவுக்குச் செல்லவும்')}</a>
          <button class="btn btn-outline" id="againSpeak">${L('Practise again', 'மீண்டும் பயிற்சி செய்யவும்')}</button></div></div>`;
      document.getElementById('againSpeak').addEventListener('click', () => renderSpeaking(body, d));
      if (state.user) {
        api('/api/english/result', { method: 'POST', body: { kind: 'speaking', correct, total: items.length } })
          .then((r) => { if (r.xpAwarded) toast(`+${r.xpAwarded} XP`); }).catch(() => {});
      }
      return;
    }
    const s = items[idx];
    body.innerHTML = `
      <div class="card center">
        <p class="muted small">${L('Sentence', 'வாக்கியம்')} ${idx + 1}/${items.length} · ${L('Listen first, then speak', 'முதலில் கேட்டு, பிறகு பேசவும்')}</p>
        <p>${esc(s.tamil)}</p>
        <h2>${esc(s.english)}</h2>
        <div class="btn-row" style="justify-content:center">
          <button class="btn btn-outline" data-speak="${esc(s.english)}">${icon('volume')} ${L('Listen', 'கேட்கவும்')}</button>
          ${hasRecognition
            ? `<button class="btn" id="micBtn">${icon('mic')} ${L('Speak (mic)', 'பேசவும் (ஒலிவாங்கி)')}</button>`
            : `<span class="badge">${L('Mic practice is not available in this browser — speak aloud and check yourself', 'இந்த உலாவியில் ஒலிவாங்கிப் பயிற்சி இல்லை — சத்தமாகப் பேசி நீங்களே சரிபார்க்கவும்')}</span>`}
        </div>
        <p id="heardText" class="small"></p>
        <div class="btn-row" style="justify-content:center">
          <button class="btn btn-ghost" id="selfWrong">${L('Wrong / I do not know', 'தவறு / தெரியவில்லை')}</button>
          <button class="btn" id="selfRight">${L('I said it correctly', 'சரியாகச் சொன்னேன்')}</button>
        </div>
      </div>`;
    document.getElementById('selfRight').addEventListener('click', () => { correct += 1; idx += 1; render(); });
    document.getElementById('selfWrong').addEventListener('click', () => { idx += 1; render(); });
    const mic = document.getElementById('micBtn');
    if (mic) mic.addEventListener('click', () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new Recognition();
      rec.lang = 'en-IN'; rec.interimResults = false;
      mic.disabled = true; mic.textContent = L('Listening… speak now', 'கேட்கிறது… இப்போது பேசவும்');
      rec.onresult = (e) => {
        const heard = e.results[0][0].transcript;
        const norm = (x) => x.toLowerCase().replace(/[^a-z ]/g, '').trim();
        const ok = norm(heard) === norm(s.english);
        document.getElementById('heardText').innerHTML =
          `${L('You said:', 'நீங்கள் சொன்னது:')} "<strong>${esc(heard)}</strong>" — ${ok ? `<strong style="color:var(--success)">${L('Correct!', 'சரி!')}</strong>` : L('There is a small difference. Press Listen and try again, or use the self-check buttons.', 'சிறிய வேறுபாடு உள்ளது. கேட்கவும் என்பதை அழுத்தி மீண்டும் முயற்சிக்கவும், அல்லது சுய சரிபார்ப்புப் பொத்தான்களைப் பயன்படுத்தவும்.')}`;
        mic.disabled = false; mic.innerHTML = `${icon('mic')} ${L('Speak again', 'மீண்டும் பேசவும்')}`;
      };
      rec.onerror = () => {
        document.getElementById('heardText').textContent =
          L('The mic did not work (permission or browser problem). Speak aloud and use the self-check buttons.', 'ஒலிவாங்கி வேலை செய்யவில்லை (அனுமதி அல்லது உலாவிச் சிக்கல்). சத்தமாகப் பேசி சுய சரிபார்ப்புப் பொத்தான்களைப் பயன்படுத்தவும்.');
        mic.disabled = false; mic.innerHTML = `${icon('mic')} ${L('Speak (mic)', 'பேசவும் (ஒலிவாங்கி)')}`;
      };
      try { rec.start(); } catch { rec.onerror(); }
    });
  }
  render();
}
function renderInterview(body, d) {
  body.innerHTML = `
    <div class="card"><h3>${L('Interview English practice', 'நேர்காணல் ஆங்கிலப் பயிற்சி')}</h3>
    <p class="muted small">${L('Listen to the question, say your answer aloud, then look at the model answer. Practise by changing it with your own name and project.', 'கேள்வியைக் கேட்டு, உங்கள் பதிலைச் சத்தமாகச் சொல்லி, பிறகு மாதிரிப் பதிலைப் பார்க்கவும். உங்கள் பெயரையும் திட்டத்தையும் வைத்து மாற்றிப் பயிற்சி செய்யவும்.')}</p>
    ${d.interview.map((item, i) => `
      <div class="sentence">
        <strong>${i + 1}. ${esc(item.q)}</strong>
        <button class="mini-btn" data-speak="${esc(item.q)}">${icon('volume')} ${L('Listen to question', 'கேள்வியைக் கேட்கவும்')}</button>
        <div class="btn-row">
          <button class="mini-btn" data-show-answer="${i}">${L('Show model answer', 'மாதிரிப் பதிலைக் காட்டவும்')}</button>
        </div>
        <div id="answer-${i}" hidden>
          <p>${esc(item.a)}</p>
          <button class="mini-btn" data-speak="${esc(item.a)}">${icon('volume')} ${L('Listen to answer', 'பதிலைக் கேட்கவும்')}</button>
          <p class="small muted">${L('Tip:', 'குறிப்பு:')} ${esc(item.tip)}</p>
        </div>
      </div>`).join('')}
    </div>`;
  body.querySelectorAll('[data-show-answer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = document.getElementById(`answer-${btn.dataset.showAnswer}`);
      box.hidden = !box.hidden;
      btn.textContent = box.hidden ? L('Show model answer', 'மாதிரிப் பதிலைக் காட்டவும்') : L('Hide answer', 'பதிலை மறைக்கவும்');
    });
  });
}
function renderEnglishQuiz(body, d) {
  const questions = shuffled(d.words).slice(0, 5).map((w) => {
    const wrong = shuffled(d.words.filter((x) => x.word !== w.word)).slice(0, 3);
    const options = shuffled([w, ...wrong]);
    return { w, options, answer: options.findIndex((o) => o.word === w.word) };
  });
  const answers = new Array(questions.length).fill(-1);
  body.innerHTML = `
    <form id="engQuizForm">
      <p class="muted">${L('Select the correct Tamil meaning for each word. Correct answers earn XP (there is a daily limit).', 'ஒவ்வொரு சொல்லுக்கும் சரியான தமிழ்ப் பொருளைத் தேர்ந்தெடுக்கவும். சரியான பதில்களுக்கு XP கிடைக்கும் (தினசரி வரம்பு உள்ளது).')}</p>
      ${questions.map((q, i) => `
        <div class="card"><strong>${i + 1}. ${L(`What does "${esc(q.w.word)}" mean?`, `"${esc(q.w.word)}" என்றால் என்ன?`)}</strong>
          ${q.options.map((o, j) => `<button type="button" class="quiz-option" data-q="${i}" data-o="${j}">${esc(o.tamil)}</button>`).join('')}
          <div class="small" id="eng-review-${i}"></div>
        </div>`).join('')}
      <div class="error-box" id="engQuizError" hidden></div>
      <button class="btn btn-block" type="submit" id="engQuizSubmit">${L('Submit', 'சமர்ப்பிக்கவும்')}</button>
      <div id="engQuizResult"></div>
    </form>`;
  body.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = Number(btn.dataset.q);
      answers[q] = Number(btn.dataset.o);
      body.querySelectorAll(`.quiz-option[data-q="${q}"]`).forEach((b) => b.classList.toggle('selected', b === btn));
    });
  });
  document.getElementById('engQuizForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('engQuizError');
    if (answers.some((a) => a < 0)) {
      errBox.textContent = L('Please select an answer for every question.', 'ஒவ்வொரு கேள்விக்கும் ஒரு பதிலைத் தேர்ந்தெடுக்கவும்.');
      errBox.hidden = false; return;
    }
    errBox.hidden = true;
    let correct = 0;
    questions.forEach((q, i) => {
      const ok = answers[i] === q.answer;
      if (ok) correct += 1;
      body.querySelectorAll(`.quiz-option[data-q="${i}"]`).forEach((b) => {
        const o = Number(b.dataset.o);
        if (o === q.answer) b.classList.add('correct');
        else if (o === answers[i]) b.classList.add('wrong');
        b.disabled = true;
      });
      document.getElementById(`eng-review-${i}`).innerHTML =
        `<p>${ok ? `<strong style="color:var(--success)">${L('Correct.', 'சரி.')}</strong>` : `<strong style="color:var(--danger)">${L('Wrong.', 'தவறு.')}</strong>`}
         ${esc(q.w.word)} = ${esc(q.w.meaning)}<br><span class="muted">"${esc(q.w.example)}"</span></p>`;
    });
    document.getElementById('engQuizSubmit').hidden = true;
    let xpText = '';
    if (state.user) {
      try {
        const r = await api('/api/english/result', { method: 'POST', body: { kind: 'quiz', correct, total: questions.length } });
        if (r.xpAwarded) xpText = ` · +${r.xpAwarded} XP`;
      } catch (err) { xpText = ` (${err.message})`; }
    } else xpText = L(' · Log in to save your XP', ' · XP ஐச் சேமிக்க உள்நுழையவும்');
    document.getElementById('engQuizResult').innerHTML = `
      <div class="result-ok" style="margin-top:14px"><strong>${L('Score:', 'மதிப்பெண்:')} ${correct}/${questions.length}</strong>${esc(xpText)}</div>
      <div class="btn-row"><a class="btn" href="#/english/words">${L('Words practice', 'சொற்கள் பயிற்சி')}</a>
      <a class="btn btn-outline" href="#/progress">${L('View progress', 'முன்னேற்றத்தைப் பார்க்கவும்')}</a></div>`;
  });
}

/* ---------------- Progress ---------------- */
async function viewProgress() {
  setActiveNav('progress');
  if (!state.user) { needLogin('#/progress'); return; }
  loading(L('Loading progress…', 'முன்னேற்றம் ஏற்றப்படுகிறது…'));
  const d = await api('/api/progress');
  const s = d.summary;
  const maxXp = Math.max(10, ...s.week.map((w) => w.xp));
  const kindLabels = {
    note_complete: L('Notes completed', 'முடித்த குறிப்புகள்'), quiz: L('Quiz correct answers', 'வினாடி வினா சரியான பதில்கள்'), coding: L('Coding solved', 'தீர்த்த நிரலாக்கம்'),
    english: L('English practice days', 'ஆங்கிலப் பயிற்சி நாட்கள்'), focus: L('Focus sessions', 'கவன அமர்வுகள்'), roadmap: L('Roadmap steps', 'வழித்தடப் படிகள்'),
    task: L('Tasks completed', 'முடித்த பணிகள்'), note_read: L('Notes read', 'படித்த குறிப்புகள்'), coding_attempt: L('Coding attempts', 'நிரலாக்க முயற்சிகள்'),
  };
  $app.innerHTML = `
    <h1>${L('My Progress', 'எனது முன்னேற்றம்')}</h1>
    <div class="stat-row">
      <div class="stat"><b>${s.streak}</b><span>${L('day streak', 'நாள் தொடர்')}</span></div>
      <div class="stat"><b>${s.totalXp} XP</b><span>${L('Level', 'நிலை')} ${s.level}</span></div>
      <div class="stat"><b>${d.notesCompleted}/${d.notesTotal}</b><span>${L('notes', 'குறிப்புகள்')}</span></div>
      <div class="stat"><b>${d.codingSolved}/${d.codingTotal}</b><span>${L('coding', 'நிரலாக்கம்')}</span></div>
    </div>
    <div class="card"><h3>${L("This week's XP", 'இந்த வார XP')}</h3>
      <div class="week-bars">${s.week.map((w) => `
        <div class="bar"><span>${w.xp}</span><i style="height:${Math.max(4, Math.round(w.xp / maxXp * 78))}px"></i>
        <span>${esc(w.date.slice(5))}</span></div>`).join('')}</div>
      <p class="small muted">${L("Today's focus:", 'இன்றைய கவனம்:')} ${d.focus.todayMinutes} ${L('min', 'நிமிடம்')} · ${L('Total:', 'மொத்தம்:')} ${d.focus.totalMinutes} ${L('min', 'நிமிடம்')}</p>
    </div>
    <div class="card"><h3>${L('Activity summary', 'செயல்பாட்டுச் சுருக்கம்')}</h3>
      ${Object.keys(s.byKind).length
        ? Object.entries(s.byKind).map(([k, v]) => `<p>${esc(kindLabels[k] || k)}: <strong>${v.count}</strong> <span class="muted small">(${v.xp} XP)</span></p>`).join('')
        : `<p class="muted">${L('No activity yet. Read a note and try its quiz — your progress will appear here.', 'இன்னும் செயல்பாடு இல்லை. ஒரு குறிப்பைப் படித்து அதன் வினாடி வினாவை முயற்சிக்கவும் — உங்கள் முன்னேற்றம் இங்கே வரும்.')}</p>`}
    </div>
    <div class="card"><h3>${L('Weak topics', 'பலவீனமான தலைப்புகள்')}</h3>
      ${d.weakTopics.length ? d.weakTopics.map((w) => `
        <p><a href="#/note/${esc(w.subjectSlug)}/${esc(w.topicSlug)}">${esc(w.subjectName)}: ${esc(w.title)}</a>
        <span class="badge hard">${L('Quiz', 'வினாடி வினா')} ${w.best_score}%</span> <span class="muted small">${w.attempts} ${L('attempts', 'முயற்சிகள்')}</span></p>`).join('')
        : `<p class="muted">${L('No weak topics — either you scored 100% in quizzes or you have not tried a quiz yet.', 'பலவீனமான தலைப்புகள் இல்லை — வினாடி வினாக்களில் 100% பெற்றிருக்கலாம் அல்லது இன்னும் வினாடி வினாவை முயற்சிக்காமல் இருக்கலாம்.')}</p>`}
    </div>
    <div class="card"><h3>${L('English summary', 'ஆங்கிலச் சுருக்கம்')}</h3>
      ${Object.keys(d.english).length
        ? Object.entries(d.english).map(([k, v]) => `<p>${esc(k)}: ${v.sessions} ${L('sessions', 'அமர்வுகள்')}, ${v.correct}/${v.total} ${L('correct', 'சரி')}</p>`).join('')
        : `<p class="muted">${L('You have not started English practice yet.', 'நீங்கள் இன்னும் ஆங்கிலப் பயிற்சியைத் தொடங்கவில்லை.')} <a href="#/english">${L('Start now', 'இப்போது தொடங்கவும்')}</a>.</p>`}
    </div>`;
}

/* ---------------- Auth / profile / more ---------------- */
function authForm(mode) {
  const isRegister = mode === 'register';
  $app.innerHTML = `
    <div class="card" style="max-width:520px;margin:20px auto">
      <h1>${isRegister ? L('Create account', 'கணக்கை உருவாக்கவும்') : L('Log in', 'உள்நுழையவும்')}</h1>
      <p class="muted small">${isRegister
        ? L('School student, college student or job seeker — anyone can create an account. It is free.', 'பள்ளி மாணவர், கல்லூரி மாணவர் அல்லது வேலை தேடுபவர் — யாரும் கணக்கை உருவாக்கலாம். இது இலவசம்.')
        : L('Welcome back. Your progress, streak and XP are all saved.', 'மீண்டும் வருக. உங்கள் முன்னேற்றம், தொடர் நாட்கள் மற்றும் XP அனைத்தும் சேமிக்கப்பட்டுள்ளன.')}</p>
      <form id="authForm">
        ${isRegister ? `<label for="authName">${L('Your name', 'உங்கள் பெயர்')}</label>
          <input id="authName" maxlength="80" required autocomplete="name" placeholder="${L('e.g. Sreejith', 'எ.கா. Sreejith')}">
          <label for="authCourse">${L('Course / class / work', 'பாடநெறி / வகுப்பு / வேலை')}</label>
          <input id="authCourse" maxlength="80" placeholder="${L('e.g. B.Sc CS, 12th standard, job seeker', 'எ.கா. B.Sc CS, 12ஆம் வகுப்பு, வேலை தேடுபவர்')}">
          <label for="authYear">${L('Year / stage', 'ஆண்டு / நிலை')}</label>
          <input id="authYear" maxlength="40" placeholder="${L('e.g. 2nd year', 'எ.கா. 2ஆம் ஆண்டு')}">
          <label for="authGoal">${L('Your goal', 'உங்கள் இலக்கு')}</label>
          <input id="authGoal" maxlength="120" placeholder="${L('e.g. Web developer job, pass exams, speak English', 'எ.கா. வலை உருவாக்குநர் வேலை, தேர்வில் வெற்றி, ஆங்கிலம் பேசுதல்')}">` : ''}
        <label for="authEmail">${L('Email', 'மின்னஞ்சல்')}</label>
        <input id="authEmail" type="email" maxlength="160" required autocomplete="email" placeholder="you@example.com">
        <label for="authPassword">${L('Password', 'கடவுச்சொல்')}</label>
        <input id="authPassword" type="password" maxlength="128" required
          autocomplete="${isRegister ? 'new-password' : 'current-password'}"
          placeholder="${isRegister ? L('At least 8 characters and one number', 'குறைந்தது 8 எழுத்துகளும் ஒரு எண்ணும்') : L('Your password', 'உங்கள் கடவுச்சொல்')}">
        <div class="error-box" id="authError" hidden></div>
        <button class="btn btn-block" type="submit" style="margin-top:16px">${isRegister ? L('Create account', 'கணக்கை உருவாக்கவும்') : L('Log in', 'உள்நுழையவும்')}</button>
      </form>
      <p class="center small" style="margin-top:14px">
        ${isRegister ? `${L('Already have an account?', 'ஏற்கனவே கணக்கு உள்ளதா?')} <a href="#/login">${L('Log in', 'உள்நுழையவும்')}</a>`
          : `${L('No account yet?', 'இன்னும் கணக்கு இல்லையா?')} <a href="#/register">${L('Create a new account', 'புதிய கணக்கை உருவாக்கவும்')}</a>`}
      </p>
      <p class="center small muted">${L('You do not need to log in to read notes —', 'குறிப்புகளைப் படிக்க உள்நுழைவு தேவையில்லை —')} <a href="#/notes">${L('go to notes', 'குறிப்புகளுக்குச் செல்லவும்')}</a></p>
    </div>`;
  document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = L('Please wait…', 'காத்திருக்கவும்…');
    const body = {
      email: document.getElementById('authEmail').value,
      password: document.getElementById('authPassword').value,
    };
    if (isRegister) {
      body.name = document.getElementById('authName').value;
      body.course = document.getElementById('authCourse').value;
      body.year = document.getElementById('authYear').value;
      body.goal = document.getElementById('authGoal').value;
    }
    try {
      const d = await api(`/api/auth/${mode}`, { method: 'POST', body });
      state.user = d.user; state.subjects = null;
      refreshAuthBtn();
      toast(`${L('Hello', 'வணக்கம்')}, ${d.user.name.split(' ')[0]}!`);
      const next = sessionStorage.getItem('afterLogin');
      sessionStorage.removeItem('afterLogin');
      location.hash = next || '#/home';
      if ((location.hash || '#/home') === (next || '#/home')) route();
    } catch (err) {
      const box = document.getElementById('authError');
      box.textContent = err.message; box.hidden = false;
      btn.disabled = false;
      btn.textContent = isRegister ? L('Create account', 'கணக்கை உருவாக்கவும்') : L('Log in', 'உள்நுழையவும்');
    }
  });
}
async function viewProfile() {
  setActiveNav('more');
  if (!state.user) { needLogin('#/profile'); return; }
  const u = state.user;
  $app.innerHTML = `
    <h1>${L('Profile', 'சுயவிவரம்')}</h1>
    <form class="card" id="profileForm">
      <p><strong>${esc(u.email)}</strong> ${u.role === 'admin' ? `<span class="badge">${L('Admin', 'நிர்வாகி')}</span>` : ''}</p>
      <label for="profName">${L('Name', 'பெயர்')}</label><input id="profName" maxlength="80" value="${esc(u.name)}">
      <label for="profCourse">${L('Course / class / work', 'பாடநெறி / வகுப்பு / வேலை')}</label><input id="profCourse" maxlength="80" value="${esc(u.course)}">
      <label for="profYear">${L('Year / stage', 'ஆண்டு / நிலை')}</label><input id="profYear" maxlength="40" value="${esc(u.year)}">
      <label for="profGoal">${L('Goal', 'இலக்கு')}</label><input id="profGoal" maxlength="120" value="${esc(u.goal)}">
      <button class="btn btn-block" type="submit" style="margin-top:14px">${L('Save', 'சேமிக்கவும்')}</button>
    </form>
    <div class="card">
      <a class="menu-link" href="#/progress">${icon('chart')} ${L('My progress', 'எனது முன்னேற்றம்')}</a>
      <a class="menu-link" href="#/my-notes">${icon('book')} ${L('My own notes', 'எனது சொந்தக் குறிப்புகள்')}</a>
      <a class="menu-link" href="#/bookmarks">${icon('bookmark')} ${L('Bookmarks', 'புத்தகக் குறிகள்')}</a>
      <a class="menu-link" href="#/feedback">${icon('message')} ${L('Feedback / note request', 'கருத்து / குறிப்பு கோரிக்கை')}</a>
      ${u.role === 'admin' ? `<a class="menu-link" href="#/admin">${icon('settings')} ${L('Admin — publish notes, feedback', 'நிர்வாகி — குறிப்புகளை வெளியிடவும், கருத்து')}</a>` : ''}
    </div>
    <button class="btn btn-ghost btn-block" id="logoutBtn">${L('Log out', 'வெளியேறவும்')}</button>
    <div class="card">
      <h3>${L('Delete account', 'கணக்கை நீக்கவும்')}</h3>
      <p class="muted small">${L(
        'Permanently deletes your account, progress/XP, own notes, tasks and exams from the server. This cannot be undone.',
        'உங்கள் கணக்கு, முன்னேற்றம்/XP, சொந்தக் குறிப்புகள், பணிகள் மற்றும் தேர்வுகள் சேவையகத்திலிருந்து நிரந்தரமாக நீக்கப்படும். இதை மீட்க முடியாது.')}</p>
      <label for="deletePassword">${L('Enter your password to confirm', 'உறுதிப்படுத்த கடவுச்சொல்லை உள்ளிடவும்')}</label>
      <input id="deletePassword" type="password" autocomplete="current-password" maxlength="128">
      <button class="btn btn-block" id="deleteAccountBtn" type="button" style="margin-top:14px;background:#b3261e">${L('Delete my account permanently', 'என் கணக்கை நிரந்தரமாக நீக்கவும்')}</button>
    </div>`;
  document.getElementById('profileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const d = await api('/api/profile', { method: 'PATCH', body: {
        name: document.getElementById('profName').value,
        course: document.getElementById('profCourse').value,
        year: document.getElementById('profYear').value,
        goal: document.getElementById('profGoal').value,
      } });
      state.user = d.user; refreshAuthBtn(); toast(L('Profile saved.', 'சுயவிவரம் சேமிக்கப்பட்டது.'));
    } catch (err) { toast(err.message); }
  });
  document.getElementById('deleteAccountBtn').addEventListener('click', async (e) => {
    const password = document.getElementById('deletePassword').value;
    if (!password) { toast(L('Enter your password to delete your account.', 'கணக்கை நீக்க கடவுச்சொல்லை உள்ளிடவும்.')); return; }
    e.currentTarget.disabled = true;
    try {
      await api('/api/profile/delete', { method: 'POST', body: { password } });
      state.user = null; state.subjects = null; refreshAuthBtn();
      toast(L('Your account and its server data have been deleted.', 'உங்கள் கணக்கும் அதன் சேவையகத் தரவும் நீக்கப்பட்டுவிட்டன.'));
      location.hash = '#/home';
    } catch (err) { toast(err.message); e.currentTarget.disabled = false; }
  });
  document.getElementById('logoutBtn').addEventListener('click', async () => {
    try { await api('/api/auth/logout', { method: 'POST', body: {} }); } catch { /* still clear locally */ }
    state.user = null; state.subjects = null; refreshAuthBtn();
    toast(L('Logged out.', 'வெளியேறினீர்கள்.'));
    location.hash = '#/home';
  });
}
function viewMore() {
  setActiveNav('more');
  $app.innerHTML = `
    <h1>${L('More', 'மேலும்')}</h1>
    <div class="card">
      <a class="menu-link" href="#/plan">${icon('calendar')} ${L('Study plan and focus timer', 'படிப்புத் திட்டமும் கவன நேரங்காட்டியும்')}</a>
      <a class="menu-link" href="#/skills">${icon('target')} ${L('Skill roadmaps', 'திறன் வழித்தடங்கள்')}</a>
      <a class="menu-link" href="#/progress">${icon('chart')} ${L('My progress', 'எனது முன்னேற்றம்')}</a>
      <a class="menu-link" href="#/my-notes">${icon('book')} ${L('My own notes', 'எனது சொந்தக் குறிப்புகள்')}</a>
      <a class="menu-link" href="#/bookmarks">${icon('bookmark')} ${L('Bookmarks', 'புத்தகக் குறிகள்')}</a>
      <a class="menu-link" href="#/profile">${icon('user')} ${L('Profile', 'சுயவிவரம்')}</a>
      <a class="menu-link" href="#/feedback">${icon('message')} ${L('Feedback / note request', 'கருத்து / குறிப்பு கோரிக்கை')}</a>
      <a class="menu-link" href="#/about">${icon('award')} ${L('About Padippu Nanban', 'Padippu Nanban பற்றி')}</a>
      ${state.user && state.user.role === 'admin' ? `<a class="menu-link" href="#/admin">${icon('settings')} ${L('Admin', 'நிர்வாகி')}</a>` : ''}
    </div>`;
}
function viewFeedback() {
  setActiveNav('more');
  $app.innerHTML = `
    <h1>${L('Feedback', 'கருத்து')}</h1>
    <p class="muted">${L('Tell us about a problem or an idea, or if you need notes for a new subject. The admin will see it.', 'ஒரு சிக்கல் அல்லது யோசனை பற்றிச் சொல்லவும், அல்லது புதிய பாடத்திற்குக் குறிப்புகள் தேவைப்பட்டால் கேட்கவும். நிர்வாகி அதைப் பார்ப்பார்.')}</p>
    <form class="card" id="feedbackForm">
      <label for="fbCategory">${L('Category', 'வகை')}</label>
      <select id="fbCategory">
        <option value="problem">${L('Problem / bug', 'சிக்கல் / பிழை')}</option>
        <option value="idea">${L('Idea', 'யோசனை')}</option>
        <option value="note_request">${L('New notes request', 'புதிய குறிப்புகள் கோரிக்கை')}</option>
        <option value="other">${L('Other', 'மற்றவை')}</option>
      </select>
      <label for="fbName">${L('Name (optional)', 'பெயர் (விருப்பம்)')}</label><input id="fbName" maxlength="80" value="${esc(state.user ? state.user.name : '')}">
      <label for="fbContact">${L('Contact (optional)', 'தொடர்பு (விருப்பம்)')}</label><input id="fbContact" maxlength="120" placeholder="${L('Email or phone', 'மின்னஞ்சல் அல்லது தொலைபேசி')}">
      <label for="fbMessage">${L('Message', 'செய்தி')}</label>
      <textarea id="fbMessage" maxlength="1000" required placeholder="${L('Clearly describe the problem or the notes you need', 'சிக்கலை அல்லது உங்களுக்குத் தேவையான குறிப்புகளைத் தெளிவாக விவரிக்கவும்')}"></textarea>
      <input type="text" id="fbWebsite" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
      <div class="error-box" id="fbError" hidden></div>
      <button class="btn btn-block" type="submit" style="margin-top:14px">${L('Send feedback', 'கருத்தை அனுப்பவும்')}</button>
    </form>`;
  document.getElementById('feedbackForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      const d = await api('/api/feedback', { method: 'POST', body: {
        category: document.getElementById('fbCategory').value,
        name: document.getElementById('fbName').value,
        contact: document.getElementById('fbContact').value,
        message: document.getElementById('fbMessage').value,
        website: document.getElementById('fbWebsite').value,
      } });
      toast(d.message);
      location.hash = '#/home';
    } catch (err) {
      const box = document.getElementById('fbError');
      box.textContent = err.message; box.hidden = false; btn.disabled = false;
    }
  });
}

/* ---------------- Admin ---------------- */
async function viewAdmin() {
  setActiveNav('more');
  if (!state.user) { needLogin('#/admin'); return; }
  if (state.user.role !== 'admin') { errorView(new Error(L('Only an admin can view this page.', 'நிர்வாகி மட்டுமே இந்தப் பக்கத்தைப் பார்க்க முடியும்.')), '#/home'); return; }
  loading(L('Loading admin…', 'நிர்வாகப் பக்கம் ஏற்றப்படுகிறது…'));
  const [statsD, notesD, fbD] = await Promise.all([
    api('/api/admin/stats'), api('/api/admin/notes'), api('/api/admin/feedback'),
  ]);
  $app.innerHTML = `
    <h1>${L('Admin', 'நிர்வாகி')}</h1>
    <div class="stat-row">
      <div class="stat"><b>${statsD.stats.users}</b><span>${L('users', 'பயனர்கள்')}</span></div>
      <div class="stat"><b>${statsD.library.notes}</b><span>${L('library notes', 'நூலகக் குறிப்புகள்')}</span></div>
      <div class="stat"><b>${statsD.stats.feedback_new}</b><span>${L('new feedback', 'புதிய கருத்துகள்')}</span></div>
      <div class="stat"><b>${statsD.stats.coding_submissions}</b><span>${L('coding submissions', 'நிரலாக்கச் சமர்ப்பிப்புகள்')}</span></div>
    </div>
    <form class="card" id="adminNoteForm">
      <h3>${L('Add / publish a real note', 'உண்மையான குறிப்பைச் சேர்க்கவும் / வெளியிடவும்')}</h3>
      <p class="muted small">${L('You can add notes for any course (Arts, Commerce, Science, Engineering and more). Once published, every student can see it.', 'எந்தப் பாடநெறிக்கும் குறிப்புகளைச் சேர்க்கலாம் (கலை, வணிகம், அறிவியல், பொறியியல் மற்றும் பல). வெளியிட்டதும் ஒவ்வொரு மாணவரும் அதைப் பார்க்கலாம்.')}</p>
      <label for="anSubject">${L('Subject name', 'பாடத்தின் பெயர்')}</label>
      <input id="anSubject" maxlength="80" required placeholder="${L('e.g. Accountancy, Physics, B.Com Marketing', 'எ.கா. Accountancy, Physics, B.Com Marketing')}">
      <label for="anTitle">${L('Topic title', 'தலைப்பின் பெயர்')}</label>
      <input id="anTitle" maxlength="160" required placeholder="${L('e.g. Journal Entries Basics', 'எ.கா. Journal Entries Basics')}">
      <label for="anIntro">${L('Introduction / definition', 'அறிமுகம் / வரையறை')}</label>
      <textarea id="anIntro" maxlength="4000" required></textarea>
      <label for="anTamil">${L('Tamil help line', 'தமிழ் உதவி வரி')}</label>
      <textarea id="anTamil" maxlength="1000"></textarea>
      <label for="anKey">${L('Key points (one point per line)', 'முக்கிய புள்ளிகள் (ஒரு வரிக்கு ஒரு புள்ளி)')}</label>
      <textarea id="anKey" placeholder="${L('Point 1', 'புள்ளி 1')}&#10;${L('Point 2', 'புள்ளி 2')}&#10;${L('Point 3', 'புள்ளி 3')}"></textarea>
      <label for="anExample">${L('Example', 'எடுத்துக்காட்டு')}</label>
      <textarea id="anExample" maxlength="4000"></textarea>
      <label for="anExam">${L('Exam points (one point per line)', 'தேர்வுப் புள்ளிகள் (ஒரு வரிக்கு ஒரு புள்ளி)')}</label>
      <textarea id="anExam"></textarea>
      <label style="display:flex;gap:9px;align-items:center;font-weight:600">
        <input type="checkbox" id="anPublished" style="width:22px;height:22px;min-height:22px"> ${L('Publish now', 'இப்போது வெளியிடவும்')}
      </label>
      <div class="error-box" id="anError" hidden></div>
      <button class="btn btn-block" type="submit" style="margin-top:12px">${L('Save note', 'குறிப்பைச் சேமிக்கவும்')}</button>
    </form>
    <div class="card"><h3>${L('Admin notes', 'நிர்வாகக் குறிப்புகள்')} (${notesD.notes.length})</h3>
      ${notesD.notes.length ? notesD.notes.map((n) => `
        <div class="task"><span class="grow"><strong>${esc(n.title)}</strong>
          <span class="badge">${esc(n.subject_name)}</span>
          <span class="badge">${n.published ? L('Published', 'வெளியிடப்பட்டது') : L('Draft', 'வரைவு')}</span></span>
          <button class="mini-btn" data-admin-toggle="${esc(n.id)}" data-pub="${n.published ? '1' : '0'}">${n.published ? L('Unpublish', 'வெளியீட்டை நிறுத்தவும்') : L('Publish', 'வெளியிடவும்')}</button>
          <button class="mini-btn" data-admin-delete="${esc(n.id)}">${icon('trash')}</button>
        </div>`).join('') : `<p class="muted">${L('No admin notes yet. Add teacher notes in the form above.', 'இன்னும் நிர்வாகக் குறிப்புகள் இல்லை. மேலே உள்ள படிவத்தில் ஆசிரியர் குறிப்புகளைச் சேர்க்கவும்.')}</p>`}
    </div>
    <div class="card"><h3>${L('Feedback', 'கருத்து')} (${fbD.feedback.length})</h3>
      ${fbD.feedback.length ? fbD.feedback.map((f) => `
        <div class="sentence"><span class="badge">${esc(f.category)}</span> <span class="badge">${esc(f.status)}</span>
          <p>${esc(f.message)}</p>
          <p class="small muted">${esc(f.name || L('Guest', 'விருந்தினர்'))}${f.contact ? ` · ${esc(f.contact)}` : ''} · ${esc(String(f.created_at).slice(0, 10))}</p>
          <div class="btn-row">
            <button class="mini-btn" data-fb-status="${esc(f.id)}:read">${L('Read', 'படித்தது')}</button>
            <button class="mini-btn" data-fb-status="${esc(f.id)}:resolved">${L('Resolved', 'தீர்க்கப்பட்டது')}</button>
            <button class="mini-btn" data-fb-status="${esc(f.id)}:dismissed">${L('Dismiss', 'நிராகரிக்கவும்')}</button>
          </div></div>`).join('') : `<p class="muted">${L('No feedback yet.', 'இன்னும் கருத்துகள் வரவில்லை.')}</p>`}
    </div>`;
  const lines = (id) => document.getElementById(id).value.split('\n').map((s) => s.trim()).filter(Boolean);
  document.getElementById('adminNoteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      await api('/api/admin/notes', { method: 'POST', body: {
        subject_name: document.getElementById('anSubject').value,
        title: document.getElementById('anTitle').value,
        intro: document.getElementById('anIntro').value,
        tamil: document.getElementById('anTamil').value,
        key_points: lines('anKey'),
        example: document.getElementById('anExample').value,
        exam_points: lines('anExam'),
        published: document.getElementById('anPublished').checked,
      } });
      state.subjects = null;
      toast(L('Note saved.', 'குறிப்பு சேமிக்கப்பட்டது.'));
      viewAdmin();
    } catch (err) {
      const box = document.getElementById('anError');
      box.textContent = err.message; box.hidden = false; btn.disabled = false;
    }
  });
  $app.querySelectorAll('[data-admin-toggle]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await api(`/api/admin/notes/${btn.dataset.adminToggle}`, {
          method: 'PATCH', body: { published: btn.dataset.pub !== '1' },
        });
        state.subjects = null; viewAdmin();
      } catch (err) { toast(err.message); }
    });
  });
  $app.querySelectorAll('[data-admin-delete]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(L('Delete this note?', 'இந்தக் குறிப்பை அழிக்கவா?'))) return;
      try {
        await api(`/api/admin/notes/${btn.dataset.adminDelete}`, { method: 'DELETE' });
        state.subjects = null; viewAdmin();
      } catch (err) { toast(err.message); }
    });
  });
  $app.querySelectorAll('[data-fb-status]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const [id, status] = btn.dataset.fbStatus.split(':');
      try { await api(`/api/admin/feedback/${id}`, { method: 'PATCH', body: { status } }); viewAdmin(); }
      catch (err) { toast(err.message); }
    });
  });
}

/* ---------------- Static pages ---------------- */
function viewStatic(page) {
  setActiveNav('more');
  const pages = {
    about: L(
      `<h1>About Padippu Nanban</h1>
      <div class="card"><p><strong>Padippu Nanban by CodeQor</strong> is a student learning app created by Sreejith.
      Real exam notes, a study plan, skill roadmaps, daily coding practice and Tamil-to-English speaking practice — all in one place.</p>
      <p>School student, college student or job seeker — this app is made to be useful for everyone.
      Every note is real and useful for exams. If you need notes for a new subject, send a request through Feedback.</p></div>`,
      `<h1>Padippu Nanban பற்றி</h1>
      <div class="card"><p><strong>Padippu Nanban by CodeQor</strong> என்பது Sreejith உருவாக்கிய மாணவர் கற்றல் செயலி.
      உண்மையான தேர்வுக் குறிப்புகள், படிப்புத் திட்டம், திறன் வழித்தடங்கள், தினசரி நிரலாக்கப் பயிற்சி மற்றும் தமிழிலிருந்து ஆங்கிலப் பேச்சுப் பயிற்சி — அனைத்தும் ஒரே இடத்தில்.</p>
      <p>பள்ளி மாணவர், கல்லூரி மாணவர் அல்லது வேலை தேடுபவர் — இந்தச் செயலி அனைவருக்கும் பயனுள்ளதாக இருக்க உருவாக்கப்பட்டது.
      ஒவ்வொரு குறிப்பும் உண்மையானது, தேர்வுக்குப் பயனுள்ளது. புதிய பாடத்திற்குக் குறிப்புகள் தேவைப்பட்டால், கருத்துப் பக்கத்தில் கோரிக்கை அனுப்பவும்.</p></div>`),
    privacy: L(
      `<h1>Privacy</h1>
      <div class="card"><p>Your account details (name, email, course), progress, own notes and tasks are used only to save your learning progress.</p>
      <p>Your password is stored safely as a hash, so nobody can see it. Your own notes are private — only you can see them.
      We never sell your data to anyone, and there are no ads. Do not type secret numbers such as Aadhaar or PAN here.</p>
      <p>If you want your account deleted, tell us through Feedback and the admin will remove it.</p></div>`,
      `<h1>தனியுரிமை</h1>
      <div class="card"><p>உங்கள் கணக்கு விவரங்கள் (பெயர், மின்னஞ்சல், பாடநெறி), முன்னேற்றம், சொந்தக் குறிப்புகள் மற்றும் பணிகள் உங்கள் கற்றல் முன்னேற்றத்தைச் சேமிக்க மட்டுமே பயன்படுத்தப்படும்.</p>
      <p>உங்கள் கடவுச்சொல் பாதுகாப்பாக ஹாஷ் செய்யப்பட்டு சேமிக்கப்படும், எனவே யாரும் அதைப் பார்க்க முடியாது. உங்கள் சொந்தக் குறிப்புகள் தனிப்பட்டவை — நீங்கள் மட்டுமே பார்க்க முடியும்.
      உங்கள் தரவை நாங்கள் யாருக்கும் விற்க மாட்டோம், விளம்பரங்களும் இல்லை. Aadhaar அல்லது PAN போன்ற இரகசிய எண்களை இங்கே தட்டச்சு செய்ய வேண்டாம்.</p>
      <p>உங்கள் கணக்கை அழிக்க விரும்பினால், கருத்துப் பக்கத்தில் சொல்லவும்; நிர்வாகி அதை நீக்குவார்.</p></div>`),
    terms: L(
      `<h1>Terms</h1>
      <div class="card"><p>Padippu Nanban is for learning. The notes help with exam preparation, but please also check your college syllabus and your teacher's notes.</p>
      <p>Do not put anyone else's private details in your own notes. Accounts that misuse the app may be removed.
      This is a free service — if the server has gone to sleep, the first load may take a little time.</p></div>`,
      `<h1>விதிமுறைகள்</h1>
      <div class="card"><p>Padippu Nanban கற்றலுக்காக உள்ளது. குறிப்புகள் தேர்வுத் தயாரிப்புக்கு உதவும், ஆனால் உங்கள் கல்லூரிப் பாடத்திட்டத்தையும் ஆசிரியரின் குறிப்புகளையும் சரிபார்க்கவும்.</p>
      <p>உங்கள் சொந்தக் குறிப்புகளில் வேறு யாருடைய தனிப்பட்ட விவரங்களையும் வைக்க வேண்டாம். செயலியைத் தவறாகப் பயன்படுத்தும் கணக்குகள் நீக்கப்படலாம்.
      இது ஒரு இலவசச் சேவை — சேவையகம் உறங்கியிருந்தால், முதல் முறை ஏற்ற சிறிது நேரம் ஆகலாம்.</p></div>`),
  };
  $app.innerHTML = pages[page] || pages.about;
}

/* ---------------- Router ---------------- */
async function route() {
  if (focusTimer) { clearInterval(focusTimer); focusTimer = null; }
  const hash = location.hash || '#/home';
  const parts = hash.replace(/^#\//, '').split('/').filter(Boolean);
  const [page, a, b] = parts;
  try {
    if (!page || page === 'home') await viewHome();
    else if (page === 'notes') await viewNotes();
    else if (page === 'subject') await viewSubject(a);
    else if (page === 'note') await viewNote(a, b);
    else if (page === 'flashcards') await viewFlashcards(a, b);
    else if (page === 'quiz') await viewQuiz(a, b);
    else if (page === 'bookmarks') await viewBookmarks();
    else if (page === 'my-notes') await viewMyNotes();
    else if (page === 'plan') await viewPlan(a);
    else if (page === 'skills') await viewSkills();
    else if (page === 'coding') await viewCoding();
    else if (page === 'problem') await viewProblem(a);
    else if (page === 'english') await viewEnglish(a || 'words');
    else if (page === 'progress') await viewProgress();
    else if (page === 'login') { setActiveNav(''); authForm('login'); }
    else if (page === 'register') { setActiveNav(''); authForm('register'); }
    else if (page === 'profile') await viewProfile();
    else if (page === 'more') viewMore();
    else if (page === 'feedback') viewFeedback();
    else if (page === 'admin') await viewAdmin();
    else if (['about', 'privacy', 'terms'].includes(page)) viewStatic(page);
    else await viewHome();
  } catch (err) {
    errorView(err);
  }
  window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
(async () => {
  try {
    const d = await api('/api/auth/me');
    state.user = d.user;
  } catch { state.user = null; }
  refreshAuthBtn();
  route();
})();
