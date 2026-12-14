#!/usr/bin/env node
// Phase 4 — unified lab skin. One lab per run: node scripts/skin-lab.mjs <id>
//
// Adds to the chosen lab:
//  1. class "sx-lab" on <body> (scope for all overrides)
//  2. a small <style id="sx-skin"> that remaps the lab's own CSS variables
//     to the shared tokens in spectrix-tokens.css, applies the product
//     fonts (Inter / Space Grotesk / JetBrains Mono), restyles the hero
//     and active buttons, and adds hero stat pills.
//
// Visual only: no lab logic, markup structure (beyond the pill row) or
// content is touched. Idempotent: a second run is a no-op.
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const LABS = {
  'analog-1a': {
    file: 'public/analog/Analog_1A.html',
    track: 'analog',
    level: '1A',
    pills: ['Analog Track', 'Level 1A', 'Interactive Simulator', 'Quiz Included'],
  },
  'analog-1b': {
    file: 'public/analog/Analog_1B.html',
    track: 'analog',
    level: '1B',
    pills: ['Analog Track', 'Level 1B', 'Interactive Simulator', 'Worked Problems + Quiz'],
  },
};

const id = process.argv[2];
if (!LABS[id]) {
  console.error(`Usage: node scripts/skin-lab.mjs <${Object.keys(LABS).join('|')}>`);
  process.exit(1);
}
const lab = LABS[id];
const path = join(root, lab.file);
const accentVar = lab.track === 'digital' ? '--sx-track-digital' : '--sx-track-analog';
const accentLight = lab.track === 'digital' ? '#0e7490' : '#b45309';

const skinCss = `
<style id="sx-skin">
/* SPECTRIX unified lab skin — variables remap to spectrix-tokens.css. Visual only. */
body.sx-lab{
  --sx-accent:var(${accentVar});
  --bg:var(--sx-bg);
  --bg2:var(--sx-midnight-800);
  --panel:var(--sx-bg-raised);
  --p2:var(--sx-midnight-700);
  --line:var(--sx-border);
  --ink:var(--sx-heading);
  --mut:var(--sx-text-muted);
  --cy:var(${accentVar});
  --or:#f97316;
  --gr:#4ade80;
  --rd:#f87171;
  --svg:var(--sx-midnight-800);
  --chip:var(--sx-midnight-700);
  --btn:var(--sx-midnight-600);
  --pri:#b45309;
  --goodbg:rgba(74,222,128,.12);
  --badbg:rgba(248,113,113,.12);
  --ledoff:#475569;
  font-family:var(--sx-font-sans);
}
[data-theme='light'] body.sx-lab{
  --p2:#e2e8f0;
  --cy:${accentLight};
  --or:#c2410c;
  --gr:#15803d;
  --rd:#dc2626;
  --svg:#f8fafc;
  --chip:#ffffff;
  --btn:#e2e8f0;
  --pri:${accentLight};
  --goodbg:rgba(21,128,61,.12);
  --badbg:rgba(220,38,38,.10);
  --ledoff:#94a3b8;
}
body.sx-lab h1,body.sx-lab h2,body.sx-lab h3{font-family:var(--sx-font-display);letter-spacing:-.01em}
body.sx-lab td,body.sx-lab th{font-variant-numeric:tabular-nums}
body.sx-lab .ctl b,body.sx-lab .rd b{font-family:var(--sx-font-mono);font-variant-numeric:tabular-nums}
body.sx-lab .hero{background:linear-gradient(135deg,var(--sx-midnight-800),var(--sx-midnight-950));border:1px solid var(--sx-border);border-radius:var(--sx-radius-xl);padding:28px;color:var(--sx-heading)}
body.sx-lab .hero h1{font-family:var(--sx-font-display)}
body.sx-lab .hero p{color:var(--sx-text-secondary)}
body.sx-lab .tag{color:var(--sx-amber-300);font-family:var(--sx-font-mono);letter-spacing:.3em;text-transform:uppercase}
body.sx-lab button.on,body.sx-lab button.pri{background:var(--pri);border-color:var(${accentVar});color:#fff}
body.sx-lab .sx-hero-pills{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;padding:0}
body.sx-lab .sx-hero-pills span{font-family:var(--sx-font-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;padding:5px 12px;border-radius:999px;border:1px solid var(--sx-border);background:color-mix(in srgb,var(--sx-bg-raised) 70%,transparent);color:var(--sx-text-secondary)}
[data-theme='light'] body.sx-lab .hero{background:linear-gradient(135deg,#ffffff,#eef2f7)}
[data-theme='light'] body.sx-lab .hero p{color:#334155}
[data-theme='light'] body.sx-lab .tag{color:#92400e}
@media (max-width:640px){body.sx-lab .hero{padding:20px}}
@media (prefers-reduced-motion:reduce){body.sx-lab *{transition:none!important;animation:none!important}}
</style>`;

const pillsHtml = `\n<div class="sx-hero-pills" aria-label="Lab summary">${lab.pills
  .map((p) => `<span>${p}</span>`)
  .join('')}</div>`;

const before = statSync(path).size;
let html = readFileSync(path, 'utf8');

if (html.includes('<style id="sx-skin">')) {
  console.log(`= ${lab.file}: skin already present, skipped`);
  process.exit(0);
}

// 1. scope class on <body>
if (!/<body[^>]*class="[^"]*sx-lab/.test(html)) {
  if (!html.replace(/<body(\s|>)/, '<body class="sx-lab"$1').includes('sx-lab')) {
    console.error('ABORT: could not add sx-lab class to <body>');
    process.exit(1);
  }
  html = html.replace(/<body(\s|>)/, '<body class="sx-lab"$1');
}

// 2. hero stat pills — inserted after the hero lead paragraph
if (!html.includes('sx-hero-pills')) {
  const heroIdx = html.indexOf('<div class="hero">');
  if (heroIdx === -1) {
    console.error('ABORT: hero block not found');
    process.exit(1);
  }
  const closeIdx = html.indexOf('</p></div>', heroIdx);
  if (closeIdx === -1) {
    console.error('ABORT: hero lead paragraph close not found — inspect manually');
    process.exit(1);
  }
  const at = closeIdx + '</p>'.length;
  html = html.slice(0, at) + pillsHtml + html.slice(at);
}

// 3. skin style before </head> (last in cascade after tokens/shell links)
html = html.replace('</head>', skinCss + '\n</head>');

writeFileSync(path, html);
const after = statSync(path).size;
const delta = after - before;
console.log(`+ ${lab.file}: ${before} -> ${after} (${delta >= 0 ? '+' : ''}${delta} B)`);
if (Math.abs(delta) > 20480) {
  console.warn(`WARN: changed by more than 20 KB (${delta} B)`);
  process.exit(1);
}
