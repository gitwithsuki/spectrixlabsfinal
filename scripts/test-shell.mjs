/* Shell smoke test: loads each lab in jsdom and checks the injected chrome
   works (theme toggle, completion, prev/next, level switcher, tab mirroring). */
import { readFileSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import jsdomPkg from 'jsdom';
import undici from 'undici';
const { JSDOM, VirtualConsole } = jsdomPkg;
const { Dispatcher } = undici;

class LocalDispatcher extends Dispatcher {
  dispatch(opts, handler) {
    const urlString = opts.opaque?.url || opts.origin + opts.path;
    let pathname;
    try {
      pathname = new URL(urlString).pathname;
    } catch {
      handler.onResponseError?.(null, new Error(`bad url: ${urlString}`));
      return false;
    }
    const file = join(root, 'public', normalize(decodeURIComponent(pathname)));
    let buf;
    try {
      buf = readFileSync(file);
    } catch {
      handler.onResponseError?.(null, new Error(`not found: ${pathname}`));
      return false;
    }
    const controller = { resume() {}, pause() {}, abort() {}, paused: false, aborted: false };
    try {
      handler.onRequestStart?.(controller, {});
      handler.onResponseStart?.(controller, 200, { 'content-type': guessType(pathname) }, 'OK');
      handler.onResponseData?.(controller, buf);
      handler.onResponseEnd?.(controller, {});
    } catch (e) {
      handler.onResponseError?.(controller, e);
    }
    return true;
  }
}

function guessType(p) {
  if (p.endsWith('.html')) return 'text/html; charset=utf-8';
  if (p.endsWith('.css')) return 'text/css; charset=utf-8';
  if (p.endsWith('.js')) return 'text/javascript; charset=utf-8';
  return 'application/octet-stream';
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const LABS = [
  ['analog/Analog_1A.html', 'analog'], ['analog/Analog_1B.html', 'analog'],
  ['analog/Analog_1C.html', 'analog'], ['analog/Analog_1D.html', 'analog'],
  ['analog/Analog_2A.html', 'analog'], ['analog/Analog_2B.html', 'analog'],
  ['analog/Analog_2C.html', 'analog'],
  ['digital/Digital_1A.html', 'digital'], ['digital/Digital_1B.html', 'digital'],
  ['digital/Digital_1C.html', 'digital'], ['digital/Digital_1D.html', 'digital'],
  ['digital/Digital_2A.html', 'digital'], ['digital/Digital_2B.html', 'digital'],
  ['digital/Digital_2C.html', 'digital'],
];

const registry = readFileSync(join(root, 'public/spectrix-registry.js'), 'utf8');
const shellJs = readFileSync(join(root, 'public/spectrix-shell.js'), 'utf8');

let failures = 0;

for (const [file, track] of LABS) {
  const html = readFileSync(join(root, 'public', file), 'utf8');
  const virtualConsole = new (await import('jsdom')).VirtualConsole();
  const errors = [];
  virtualConsole.on('jsdomError', (e) => errors.push(String(e)));
  virtualConsole.on('error', (...a) => errors.push(a.join(' ')));

  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: new LocalDispatcher(),
    pretendToBeVisual: true,
    url: `https://spectrix.test/${file}`,
    virtualConsole,
  });
  const { window } = dom;
  window.HTMLElement.prototype.scrollIntoView = function () {};
  window.scrollTo = function () {};
  window.matchMedia = window.matchMedia || function () {
    return { matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} };
  };
  window.URL.createObjectURL = window.URL.createObjectURL || function () { return 'blob:mock'; };
  window.URL.revokeObjectURL = window.URL.revokeObjectURL || function () {};
  const ctxStub = { clearRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, fill() {}, arc() {}, fillRect() {}, strokeRect() {}, fillText() {}, createLinearGradient: () => ({ addColorStop() {} }), setTransform() {}, measureText: () => ({ width: 0 }), save() {}, restore() {}, translate() {}, rotate() {}, scale() {}, closePath() {}, quadraticCurveTo() {}, bezierCurveTo() {}, ellipse() {}, setLineDash() {}, arcTo() {}, rect() {}, clip() {}, drawImage() {}, getImageData: () => ({ data: [] }), putImageData() {}, createImageData: () => ({ data: [] }), lineDashOffset: 0 };
  window.HTMLCanvasElement.prototype.getContext = function () { return ctxStub; };
  if (window.OffscreenCanvas) {
    window.OffscreenCanvas.prototype.getContext = function () { return ctxStub; };
  }

  try {
  // ... test body operates on `window`
  const doc = window.document;
  const t = (name, cond) => {
    if (!cond) { failures++; console.log(`  FAIL ${file}: ${name}`); }
  };

  t('header exists', doc.querySelector('.sx-header'));
  t('logo link', doc.querySelector('.sx-logo')?.getAttribute('href') === '/');
  t('home link', doc.querySelector('.sx-header-nav a')?.getAttribute('href') === '/');
  t('breadcrumb', doc.querySelector('.sx-breadcrumb')?.textContent.includes('Level'));
  t('theme=dark default', doc.documentElement.getAttribute('data-theme') === 'dark');
  t('level select populated', (doc.querySelectorAll('.sx-level-select option')?.length || 0) === 7);
  t('complete button', !!doc.querySelector('.sx-complete'));
  t('prev/next present', doc.querySelectorAll('.sx-prev').length >= 1 && doc.querySelectorAll('.sx-next').length >= 1);
  t('footer links', doc.querySelectorAll('.sx-footer-links a').length === 3);
  t('title set', /Level \d[A-D] · /.test(doc.title));

    // Track accent
    const sh = doc.querySelector('.sx-shell');
    t('track set', sh?.getAttribute('data-track') === track);

    // Wait for shell.js (deferred) to run
    for (let i = 0; i < 20 && !doc.documentElement.getAttribute('data-theme'); i++) {
      await new Promise((r) => setTimeout(r, 25));
    }

  doc.querySelector('.sx-theme-toggle').click();
  t('theme toggled to light', doc.documentElement.getAttribute('data-theme') === 'light');
  doc.querySelector('.sx-theme-toggle').click();
  t('theme back to dark', doc.documentElement.getAttribute('data-theme') === 'dark');

  // Completion round-trip
  doc.querySelector('.sx-complete').click();
  t('marked complete', doc.querySelector('.sx-complete').textContent.includes('Completed'));
  t('stored', JSON.parse(window.localStorage.getItem('spectrix-completed') || '{}')[doc.documentElement.getAttribute('data-sx-id')] === true);
  doc.querySelector('.sx-complete').click();
  t('unmarked', !doc.querySelector('.sx-complete').textContent.includes('Completed'));

  // Prev disabled on 1A, next disabled on 2C
  const id = doc.documentElement.getAttribute('data-sx-id');
  if (id.endsWith('1a')) t('prev disabled on 1A', doc.querySelector('.sx-footerbar .sx-prev').disabled);
  if (id.endsWith('2c')) t('next disabled on 2C', doc.querySelector('.sx-footerbar .sx-next').disabled);

  // Digital: tab mirroring (navlinks exist with non-"Main site" buttons)
  if (track === 'digital') {
    const tabs = doc.querySelectorAll('.sx-tabs button');
    const orig = Array.from(doc.querySelectorAll('.navlinks button')).filter((b) => b.textContent.trim().toLowerCase() !== 'main site');
    t(`tabs mirrored (${orig.length})`, tabs.length === orig.length && orig.length > 0);
    // Main site repointed
    const mainBtn = Array.from(doc.querySelectorAll('.navlinks button')).find((b) => /main site/i.test(b.textContent));
    if (mainBtn) t('main site -> /', (mainBtn.getAttribute('onclick') || '').includes("location.href='/'"));
    t('built-in header hidden', doc.querySelector('style[data-sx-injected]')?.textContent.includes('.top{display:none'));
  }

  // Analog: per-lab theme buttons hidden but present (JS binds to them)
  if (track === 'analog') {
    const tb = doc.getElementById('themeBtn');
    t('per-lab themeBtn hidden but present', !!tb && tb.hidden);
  }

  const realErrors = errors.filter((e) => !/Could not load link|css|Uncaught\s*$|not implemented/i.test(e));
  t(`no console errors (${realErrors.length})`, realErrors.length === 0);
  if (realErrors.length) console.log('   errors:', realErrors.slice(0, 3));

  console.log(`ok ${file}`);
  } catch (e) {
    failures++;
    console.log(`ERROR ${file}: ${e.message}`);
  } finally {
    window.close();
  }
}

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
