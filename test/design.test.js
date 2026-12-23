'use strict';
/* Design-system guardrails (v1.2.0): one primary colour, flat surfaces,
   no gradients/glow/rainbow subject tiles, no emoji icons, AA-friendly
   tokens, >=44px controls. Scans the shipped public/ files only —
   note/problem content in lib/ is untouched by design work. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const pub = path.join(__dirname, '..', 'public');
const css = fs.readFileSync(path.join(pub, 'styles.css'), 'utf8');
const appJs = fs.readFileSync(path.join(pub, 'app.js'), 'utf8');
const indexHtml = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const manifest = fs.readFileSync(path.join(pub, 'manifest.webmanifest'), 'utf8');
const icon = fs.readFileSync(path.join(pub, 'icon.svg'), 'utf8');
const shipped = css + appJs + indexHtml + manifest + icon;

test('no gradients, glow or decorative shadows in shipped UI', () => {
  assert.ok(!/linear-gradient|radial-gradient|conic-gradient/.test(css), 'gradient found');
  assert.ok(!/box-shadow:\s*(?!inset)[^;]*\d+px\s+\d+px\s+(?!0\b)/.test(css.replace(/box-shadow:inset[^;]+;/g, '')),
    'soft drop shadow found (only the inset nav underline is allowed)');
  assert.ok(!/text-shadow|filter:\s*drop-shadow|backdrop-filter/.test(css));
});

test('old AI-template palette is gone from shipped UI', () => {
  for (const hex of ['#4f46e5', '#7c3aed', '#818cf8', '#0891b2', '#be185d', '#d97706', '#fbbf24']) {
    assert.ok(!shipped.toLowerCase().includes(hex), `old colour ${hex} still shipped`);
  }
});

test('one primary colour token, used for brand surfaces', () => {
  assert.match(css, /--primary:#1b5e4b/);
  assert.match(indexHtml, /theme-color" content="#1b5e4b"/);
  assert.match(manifest, /"theme_color": "#1b5e4b"/);
  assert.match(icon, /fill="#1b5e4b"/);
});

test('subject tiles are uniform — no per-subject inline colour', () => {
  assert.ok(!/subject-icon" style=/.test(appJs), 'inline subject-icon background found');
  assert.match(css, /\.subject-icon\{[^}]*background:var\(--primary-tint\)/);
});

test('no emoji icons in shipped UI', () => {
  const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
  assert.ok(!emoji.test(appJs), 'emoji in app.js');
  assert.ok(!emoji.test(indexHtml), 'emoji in index.html');
});

test('controls keep >=44px targets and visible focus', () => {
  assert.match(css, /\.btn\{[^}]*min-height:46px/);
  assert.match(css, /\.chip\{[^}]*min-height:44px/);
  assert.match(css, /\.icon-btn\{width:44px;height:44px/);
  assert.match(css, /:focus-visible\{outline:2px solid var\(--primary\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test('reading surface and dark mode tokens present', () => {
  assert.match(css, /\.note-body\{font-size:1\.0625rem;line-height:1\.7;max-width:780px/);
  assert.match(css, /html\[data-theme="dark"\]\{[^}]*--primary:#8fd0b8/);
});

test('PWA shell intact and cache bumped for the redesign', () => {
  const sw = fs.readFileSync(path.join(pub, 'sw.js'), 'utf8');
  assert.match(sw, /padippu-nanban-v3/);
  assert.match(indexHtml, /manifest\.webmanifest/);
});
