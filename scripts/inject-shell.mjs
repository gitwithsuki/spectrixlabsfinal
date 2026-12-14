#!/usr/bin/env node
/**
 * Injects the SPECTRIX shared shell into all 14 lab pages.
 * Idempotent: running twice makes no further changes.
 *
 * For each lab it:
 *  - sets data-sx-id on <html> (e.g. analog-2b) and data-theme="dark"
 *  - sets <title> to "Level 2B · <Title> | SPECTRIX"
 *  - inserts tokens+shell CSS <link>s before </head>
 *  - inserts the shell header/breadcrumb bar right after <body>
 *  - inserts prev/next footer bar + site footer before </body>
 *  - inserts registry + shell behaviour <script defer>s before </body>
 *
 * Suppression of per-lab theme behaviour:
 *  - Analog: neutralises the `@media(prefers-color-scheme:light)` auto-light
 *    rule and removes per-lab theme buttons (#themeBtn), so the shell's
 *    data-theme attribute alone controls the palette.
 *  - Digital: hides the duplicate built-in header (.top) and repoints the
 *    "Main site" button to "/".
 *
 * Lab logic, simulators, quizzes and study content are untouched.
 */
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUB = join(root, 'public');

const LABS = [
  { file: 'analog/Analog_1A.html', id: 'analog-1a', track: 'analog', level: '1A', title: 'Series and Parallel Lab' },
  { file: 'analog/Analog_1B.html', id: 'analog-1b', track: 'analog', level: '1B', title: 'Wheatstone Bridge Lab' },
  { file: 'analog/Analog_1C.html', id: 'analog-1c', track: 'analog', level: '1C', title: 'Diode Wave-Shaping & Voltage Multiplier Lab' },
  { file: 'analog/Analog_1D.html', id: 'analog-1d', track: 'analog', level: '1D', title: 'Power Supply Lab: Transformer to Regulated DC' },
  { file: 'analog/Analog_2A.html', id: 'analog-2a', track: 'analog', level: '2A', title: 'Passive Filter Lab' },
  { file: 'analog/Analog_2B.html', id: 'analog-2b', track: 'analog', level: '2B', title: 'Modified BJT Amplifier Lab' },
  { file: 'analog/Analog_2C.html', id: 'analog-2c', track: 'analog', level: '2C', title: 'BJT Switching Circuits Lab' },
  { file: 'digital/Digital_1A.html', id: 'digital-1a', track: 'digital', level: '1A', title: 'Basic Logic Gates' },
  { file: 'digital/Digital_1B.html', id: 'digital-1b', track: 'digital', level: '1B', title: 'NPN & PNP Transistor Gates' },
  { file: 'digital/Digital_1C.html', id: 'digital-1c', track: 'digital', level: '1C', title: 'Boolean Algebra & K-Maps' },
  { file: 'digital/Digital_1D.html', id: 'digital-1d', track: 'digital', level: '1D', title: 'Universal Gates & 4-Variable K-Maps' },
  { file: 'digital/Digital_2A.html', id: 'digital-2a', track: 'digital', level: '2A', title: 'Adders, Subtractors and Parity' },
  { file: 'digital/Digital_2B.html', id: 'digital-2b', track: 'digital', level: '2B', title: 'Arithmetic Circuits on a Breadboard' },
  { file: 'digital/Digital_2C.html', id: 'digital-2c', track: 'digital', level: '2C', title: 'Adders and BCD on a Breadboard' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function cssLinks() {
  return `
<link rel="stylesheet" href="/spectrix-tokens.css" data-sx-injected>
<link rel="stylesheet" href="/spectrix-shell.css" data-sx-injected>`;
}

function headerHtml(lab) {
  const hub = `/${lab.track}/`;
  const trackName = lab.track === 'analog' ? 'Analog' : 'Digital';
  return `
<div class="sx-shell" data-track="${lab.track}" data-sx-injected>
  <header class="sx-header">
    <div class="sx-header-inner">
      <a class="sx-logo" href="/" aria-label="SPECTRIX home">
        <span class="sx-logo-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h2l2-6 3 10 3-14 3 10h3"/></svg></span>
        <span class="sx-logo-text">SPECTRI<b>X</b></span>
      </a>
      <nav class="sx-header-nav" aria-label="Site">
        <a href="/">Home</a>
        <a href="/analog/">Analog</a>
        <a href="/digital/">Digital</a>
        <a href="/" class="sx-nav-cta">Main Site</a>
      </nav>
    </div>
  </header>
  <div class="sx-bar">
    <div class="sx-bar-inner">
      <nav class="sx-breadcrumb" aria-label="Breadcrumb">
        <a href="${hub}">${trackName}</a>
        <span class="sx-crumb-sep" aria-hidden="true">&rsaquo;</span>
        <span class="sx-crumb-current">Level ${lab.level} &mdash; ${esc(lab.title)}</span>
      </nav>
      <div class="sx-bar-actions">
        <label class="sx-visually-hidden" for="sx-level-select">Jump to level</label>
        <select id="sx-level-select" class="sx-select sx-level-select"></select>
        <button type="button" class="sx-btn sx-complete" aria-pressed="false">Mark complete</button>
        <button type="button" class="sx-btn sx-icon-btn sx-theme-toggle" aria-label="Switch theme">
          <svg class="sx-theme-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
      </div>
    </div>
  </div>
</div>`;
}

function footerHtml(lab) {
  return `
<div class="sx-shell" data-track="${lab.track}" data-sx-injected>
  <div class="sx-footerbar">
    <a class="sx-btn sx-prev" href="#">&#8592; Prev</a>
    <a class="sx-btn sx-next" href="#">Next &#8594;</a>
  </div>
  <footer class="sx-footer">
    <div class="sx-footer-inner">
      <div class="sx-footer-links">
        <a href="/">Home</a>
        <a href="/analog/">Analog</a>
        <a href="/digital/">Digital</a>
      </div>
      <p class="sx-footer-copy">&copy; <span class="sx-year"></span> SPECTRIX Engineering Labs</p>
      <p class="sx-footer-tagline">Beyond Circuits. Beyond Limits.</p>
    </div>
  </footer>
</div>
<script src="/spectrix-registry.js" defer data-sx-injected></script>
<script src="/spectrix-shell.js" defer data-sx-injected></script>`;
}

let changed = 0;

for (const lab of LABS) {
  const path = join(PUB, lab.file);
  const before = statSync(path).size;
  let html = readFileSync(path, 'utf8');

  if (html.includes('data-sx-injected')) {
    console.log(`= ${lab.file}: already injected, skipped`);
    continue;
  }

  // 1. <html>: add data-sx-id + dark default theme
  if (!/ data-sx-id=/.test(html)) {
    html = html.replace(/<html(\s|>)/, `<html data-sx-id="${lab.id}"$1`);
  }
  if (!/ data-theme=/.test(html)) {
    html = html.replace(/<html /, '<html data-theme="dark" ');
  }

  // 2. Title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>Level ${lab.level} · ${esc(lab.title)} | SPECTRIX</title>`);

  // 3. Neutralise per-lab auto-light media rule (analog labs)
  if (lab.track === 'analog') {
    html = html.replace(
      '@media(prefers-color-scheme:light){:root:not([data-theme="dark"]){',
      '@media(prefers-color-scheme:light){:root:not([data-theme="never-matches"]){'
    );
    // Per-lab theme buttons: hide rather than remove — labs 2A/2B/2C bind
    // onclick handlers to #themeBtn and would crash on a missing element.
    // The shell toggle drives data-theme; the hidden button is inert.
    html = html.replace(/<button([^>]*)id="themeBtn"([^>]*)>/g,
      '<button$1id="themeBtn"$2 hidden tabindex="-1" aria-hidden="true" data-sx-suppressed>');
  }

  // 4. Digital: hide duplicate built-in header, repoint "Main site"
  if (lab.track === 'digital') {
    html = html.replace('</head>', '<style data-sx-injected>.top{display:none!important}</style></head>');
    html = html.replace(/location\.href='index\.html'/g, "location.href='/'");
  }

  // 5. CSS links before </head>; header after <body>; footer + scripts before </body>
  html = html.replace('</head>', cssLinks() + '\n</head>');
  html = html.replace(/<body[^>]*>/, (m) => m + headerHtml(lab));
  html = html.replace('</body>', footerHtml(lab) + '\n</body>');

  writeFileSync(path, html);
  const after = statSync(path).size;
  const delta = after - before;
  changed++;
  console.log(`+ ${lab.file}: ${before} -> ${after} (${delta >= 0 ? '+' : ''}${delta} B)`);
  if (Math.abs(delta) > 20480) console.warn(`WARN: ${lab.file} changed by more than 20 KB`);
}

console.log(`Injected into ${changed}/${LABS.length} labs.`);
