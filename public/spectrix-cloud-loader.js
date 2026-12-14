/* Loads accounts support only when it has been configured (public/spectrix-config.js),
   so the site costs nothing extra while accounts are switched off. */
(function () {
  'use strict';
  if (window.__sxCloudLoader) return;
  window.__sxCloudLoader = true;
  function add(src, cb) {
    var s = document.createElement('script');
    s.src = src;
    s.async = false;
    if (cb) s.onload = cb;
    s.onerror = function () { if (cb && src.indexOf('config') !== -1) cb(); };
    document.head.appendChild(s);
  }
  add('/spectrix-config.js', function () {
    var c = window.SPECTRIX_CONFIG || {};
    var on = !!(c.supabaseUrl && c.supabaseAnonKey);
    window.SPECTRIX_CONFIGURED = on;
    window.dispatchEvent(new CustomEvent('spectrix:config', { detail: { configured: on } }));
    if (on) add('/spectrix-cloud.js');
  });
})();
