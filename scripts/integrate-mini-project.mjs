#!/usr/bin/env node
/**
 * Installs the final Railway Level Crossing mini project as a SPECTRIX page
 * served at /mini-project/  (public/mini-project/index.html).
 *
 * Usage: node scripts/integrate-mini-project.mjs <path-to-railway_crossing_final.html>
 * Idempotent: always rebuilds the page from the source file you pass in.
 * The mini project's own logic (simulator, Three.js, breadboard, quiz) is untouched.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = process.argv[2];
if (!src || !existsSync(src)) { console.error('Pass the path to railway_crossing_final.html'); process.exit(1); }
const outDir = join(root, 'public', 'mini-project');
mkdirSync(outDir, { recursive: true });

let html = readFileSync(src, 'utf8');
const must = (cond, msg) => { if (!cond) { console.error('Source layout changed: ' + msg); process.exit(1); } };

// 1. <html>: dark theme attribute so the SPECTRIX shell CSS applies
must(/<html lang="en" class="scroll-smooth dark">/.test(html), '<html> tag');
html = html.replace('<html lang="en" class="scroll-smooth dark">',
  '<html lang="en" class="scroll-smooth dark" data-theme="dark" data-sx-page="mini-project">');

// 2. Title + description + favicon
must(/<title>[\s\S]*?<\/title>/.test(html), '<title>');
html = html.replace(/<title>[\s\S]*?<\/title>/,
  '<title>Mini Project · Railway Level Crossing Indicator | SPECTRIX</title>' +
  '\n<meta name="description" content="SPECTRIX mini project: a railway level crossing indicator with a live track simulator, breadboard circuit and SR-latch logic.">' +
  '\n<link rel="icon" type="image/svg+xml" href="/favicon.svg">');

// 3. Site CSS + page-level fixes (header scrolls away so the page's own sticky tab bar keeps top:0)
const css = `
<link rel="stylesheet" href="/spectrix-tokens.css" data-sx-injected>
<link rel="stylesheet" href="/spectrix-shell.css" data-sx-injected>
<style id="sx-mini">
.sx-shell .sx-header{position:relative}
.sx-shell{font-family:var(--sx-font-sans,Inter,sans-serif)}
html.day .sx-shell{--sx-bg:#ffffff}
#nav .sx-home-link{font-weight:600}
.sx-footer{margin-top:0}
</style>`;
must(html.includes('</head>'), '</head>');
html = html.replace('</head>', css + '\n</head>');

// 4. Site header right after <body ...>
const header = `
<div class="sx-shell" data-track="analog" data-sx-injected>
  <header class="sx-header">
    <div class="sx-header-inner">
      <a class="sx-logo" href="/" aria-label="SPECTRIX home">
        <span class="sx-logo-mark" aria-hidden="true"><img src="/spectrix-logo.svg" alt="" width="22" height="30"/></span>
        <span class="sx-logo-text">SPECTRI<b>X</b></span>
      </a>
      <nav class="sx-header-nav" aria-label="Site">
        <a href="/">Home</a>
        <a href="/analog/">Analog</a>
        <a href="/digital/">Digital</a>
        <a href="/#mini-project" aria-current="page">Mini Project</a>
        <a href="/" class="sx-nav-cta">Main Site</a>
      </nav>
    </div>
  </header>
</div>`;
must(/<body[^>]*>/.test(html), '<body>');
html = html.replace(/(<body[^>]*>)/, '$1' + header);

// 5. The page's own "← Main site" link used a relative index.html (would loop back to itself here)
must(html.includes('<a href="index.html">← Main site</a>'), 'Main site link');
html = html.replace('<a href="index.html">← Main site</a>', '<a href="/#mini-project" class="sx-home-link">← Main site</a>');

// 6. Site footer + theme sync before </body>
const footer = `
<div class="sx-shell" data-track="analog" data-sx-injected>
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
<script data-sx-injected>
(function(){
  try{
    var y=document.querySelector('.sx-year'); if(y) y.textContent=new Date().getFullYear();
    var root=document.documentElement, btn=document.getElementById('mode');
    function sync(){ root.setAttribute('data-theme', root.classList.contains('day')?'light':'dark'); }
    var saved=null; try{ saved=localStorage.getItem('spectrix-theme'); }catch(e){}
    if(saved==='light' && !root.classList.contains('day') && btn){ btn.click(); }
    sync();
    if(btn) btn.addEventListener('click', function(){
      sync();
      try{ localStorage.setItem('spectrix-theme', root.getAttribute('data-theme')); }catch(e){}
    });
  }catch(e){}
})();
</script>`;
const idx = html.lastIndexOf('</body>');
must(idx > -1, '</body>');
html = html.slice(0, idx) + footer + '\n' + html.slice(idx);

writeFileSync(join(outDir, 'index.html'), html);
const old = join(outDir, 'Railway_Level_Crossing.html');
if (existsSync(old)) { rmSync(old); console.log('Removed old Railway_Level_Crossing.html'); }
console.log('Wrote public/mini-project/index.html (' + html.length + ' bytes)');
