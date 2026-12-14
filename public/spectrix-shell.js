/* SPECTRIX shared lab shell behaviour.
   Expects: spectrix-tokens.css + spectrix-shell.css loaded, and the shell
   HTML inserted by scripts/inject-shell.mjs (header, bar, footerbar, footer).
   Reads window.SPECTRIX_LEVELS from spectrix-registry.js.
   The current lab file must declare: <html data-sx-id="analog-2b"> (etc.). */
(function () {
  'use strict';

  var LEVELS = (window.SPECTRIX_LEVELS || []);
  var TRACKS = {
    analog: { label: 'Analog', hub: '/analog/' },
    digital: { label: 'Digital', hub: '/digital/' }
  };

  function currentLevel() {
    var id = document.documentElement.getAttribute('data-sx-id');
    return LEVELS.find(function (l) { return l.id === id; }) || null;
  }

  function markComplete(id, done) {
    try {
      var raw = localStorage.getItem('spectrix-completed');
      var obj = raw ? JSON.parse(raw) : {};
      if (done) obj[id] = true; else delete obj[id];
      localStorage.setItem('spectrix-completed', JSON.stringify(obj));
    } catch (e) { /* storage unavailable */ }
    try {
      window.dispatchEvent(new CustomEvent('spectrix:progress', { detail: { id: id, done: !!done } }));
    } catch (e) { /* ignore */ }
  }

  function readTheme() {
    try { return localStorage.getItem('spectrix-theme'); } catch (e) { return null; }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('spectrix-theme', theme); } catch (e) { /* ignore */ }
    var t = document.querySelector('.sx-theme-toggle');
    if (t) t.setAttribute('aria-label', 'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' theme');
  }

  function init() {
    // Optional accounts (only loads if public/spectrix-config.js is filled in)
    if (!window.__sxCloudLoader) {
      var cl = document.createElement('script');
      cl.src = '/spectrix-cloud-loader.js';
      document.head.appendChild(cl);
    }
    var level = currentLevel();
    var track = level ? level.track : (document.documentElement.getAttribute('data-sx-track') || 'analog');

    // Theme: saved preference wins; default dark.
    var saved = readTheme();
    applyTheme(saved === 'light' ? 'light' : 'dark');

    var shell = document.querySelector('.sx-shell');
    if (shell) shell.setAttribute('data-track', track);

    var trackInfo = TRACKS[track] || TRACKS.analog;

    // Mirror the lab's own nav links (e.g. Digital tabs: Lessons, Circuit Lab,
    // Study Material) into a secondary tab row inside the shell bar.
    // The original buttons stay functional; these are clones that click them.
    // Works for both nav builders: data-page buttons (1A-1D) and inline
    // onclick buttons (2B/2C). "Main site" is excluded (shell header has it).
    var bar = document.querySelector('.sx-bar');
    if (bar) {
      var sxTabs = bar.querySelector('.sx-tabs');
      if (!sxTabs) {
        sxTabs = document.createElement('div');
        sxTabs.className = 'sx-tabs';
        sxTabs.setAttribute('aria-label', 'Lab sections');
        bar.appendChild(sxTabs);
      }
      var originals = Array.from(document.querySelectorAll('.navlinks button')).filter(function (b) {
        return b.textContent.trim().toLowerCase() !== 'main site';
      });
      originals.forEach(function (btn) {
        var clone = document.createElement('button');
        clone.type = 'button';
        clone.textContent = btn.textContent;
        clone.addEventListener('click', function () { btn.click(); });
        var sync = function () {
          var all = Array.from(btn.parentNode.children).filter(function (b) {
            return b.tagName === 'BUTTON' && b.textContent.trim().toLowerCase() !== 'main site';
          });
          var anyActive = all.some(function (b) { return b.classList.contains('active'); });
          clone.classList.toggle('active', anyActive && btn.classList.contains('active'));
        };
        new MutationObserver(sync).observe(btn, { attributes: true, attributeFilter: ['class'] });
        sync();
        sxTabs.appendChild(clone);
      });
    }

    // Level switcher
    var select = document.querySelector('.sx-level-select');
    if (select) {
      LEVELS.filter(function (l) { return l.track === track; }).forEach(function (l) {
        var opt = document.createElement('option');
        opt.value = l.path;
        opt.textContent = 'Level ' + l.level + ' — ' + l.title;
        if (level && l.id === level.id) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener('change', function () {
        if (select.value) window.location.href = select.value;
      });
    }

    // Prev / Next
    function bindNav(sel, path) {
      var el = document.querySelector(sel);
      if (!el) return;
      if (path) { el.href = path; el.disabled = false; }
      else { el.disabled = true; el.setAttribute('aria-disabled', 'true'); }
    }
    document.querySelectorAll('.sx-prev').forEach(function (el) {
      var p = level ? level.prev : null;
      el.href = p || '#';
      if (!p) { el.disabled = true; el.setAttribute('aria-disabled', 'true'); }
    });
    document.querySelectorAll('.sx-next').forEach(function (el) {
      var n = level ? level.next : null;
      el.href = n || '#';
      if (!n) { el.disabled = true; el.setAttribute('aria-disabled', 'true'); }
    });

    // Mark complete
    var doneBtn = document.querySelector('.sx-complete');
    function paintDone() {
      if (!doneBtn || !level) return;
      var done = !!window.SPECTRIX_COMPLETED()[level.id];
      doneBtn.classList.toggle('is-done', done);
      doneBtn.textContent = done ? '\u2713 Completed' : 'Mark complete';
      doneBtn.setAttribute('aria-pressed', String(done));
    }
    if (doneBtn && level) {
      paintDone();
      window.addEventListener('spectrix:progress-synced', paintDone);
      doneBtn.addEventListener('click', function () {
        var done = !!window.SPECTRIX_COMPLETED()[level.id];
        markComplete(level.id, !done);
        paintDone();
      });
    }

    // Theme toggle
    var themeBtn = document.querySelector('.sx-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
