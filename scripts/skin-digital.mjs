// Idempotent: remap Digital labs' own CSS variables to shared tokens + add light theme. Visual only.
import { readFileSync, writeFileSync } from 'node:fs';
const CSS = `<style id="sx-skin">
html[data-theme]{--bg:var(--sx-bg);--panel:var(--sx-bg-raised);--panel2:var(--sx-midnight-700);--text:var(--sx-heading);--muted:var(--sx-text-muted);--line:var(--sx-border);--cyan:var(--sx-amber-400);--pri:#b45309}
html[data-theme=light]{--panel2:#e2e8f0;--cyan:#b45309;--blue:#2563eb;--purple:#7c3aed;--green:#15803d;--yellow:#a16207;--danger:#dc2626;--shadow:0 10px 28px #0f172a1a}
body{font-family:var(--sx-font-sans)}
h1,h2,h3{font-family:var(--sx-font-display)}
:where(html[data-theme=light]) body{background:var(--bg)}
:where(html[data-theme=light]) button{background:#e2e8f0}
:where(html[data-theme=light]) .stat,:where(html[data-theme=light]) .card,:where(html[data-theme=light]) .panel{background:var(--panel)}
:where(html[data-theme=light]) .iconbox,:where(html[data-theme=light]) .qoption.selected{background:#cffafe}
:where(html[data-theme=light]) input,:where(html[data-theme=light]) select,:where(html[data-theme=light]) .topic,:where(html[data-theme=light]) .qoption{background:#fff}
:where(html[data-theme=light]) .result,:where(html[data-theme=light]) .status,:where(html[data-theme=light]) .stepbox{background:#f1f5f9;border-color:var(--line)}
:where(html[data-theme=light]) .material,:where(html[data-theme=light]) .navlinks button.active,:where(html[data-theme=light]) .navlinks button:hover{background:#e2e8f0}
:where(html[data-theme=light]) .gradient{background:linear-gradient(90deg,#0b1220,var(--cyan),var(--purple));-webkit-background-clip:text;background-clip:text}
:where(html[data-theme=light]) .tt tr.on td{background:#dcfce7}
:where(html[data-theme=light]) .workspace,:where(html[data-theme=light]) .heroart{color:#eaf3ff}
/* v2: Analog-style contrast — amber UI accent, bordered panels, cyan diagrams kept */
html[data-theme] .hero{background:linear-gradient(135deg,var(--sx-midnight-800),var(--sx-midnight-950));border:1px solid var(--sx-border);border-radius:var(--sx-radius-xl,22px);padding:36px;margin:24px 0}
html[data-theme=light] .hero{background:linear-gradient(135deg,#ffffff,#eef2f7)}
html[data-theme] .eyebrow{color:var(--sx-amber-300);font-family:var(--sx-font-mono);letter-spacing:.3em}
html[data-theme=light] .eyebrow{color:#92400e}
html[data-theme] .gradient{background:linear-gradient(90deg,var(--sx-heading),var(--sx-amber-300) 55%,#f97316);-webkit-background-clip:text;background-clip:text;color:transparent}
html[data-theme=light] .gradient{background:linear-gradient(90deg,#0b1220,#b45309 60%,#c2410c);-webkit-background-clip:text;background-clip:text}
html[data-theme=dark] button{background:var(--sx-midnight-700);border-color:rgba(255,255,255,.18)}
html[data-theme] button.primary,html[data-theme] .gtabs button.on{background:linear-gradient(135deg,#d97706,#b45309);border:1px solid var(--sx-amber-400);color:#fff;font-weight:700}
html[data-theme] .navlinks button.active,html[data-theme] .navlinks button:hover{color:var(--cyan);background:rgba(251,191,36,.12)}
html[data-theme] .stat,html[data-theme] .card,html[data-theme] .panel,html[data-theme] .gcard{background:var(--panel);border:1px solid var(--line)}
html[data-theme] .stat:hover,html[data-theme] .card:hover,html[data-theme] .gcard:hover{border-color:rgba(251,191,36,.55)}
html[data-theme] .stat strong{color:var(--cyan);font-family:var(--sx-font-mono)}
html[data-theme] .iconbox{background:rgba(251,191,36,.14);color:var(--cyan)}
html[data-theme] .badge-pill{background:rgba(251,191,36,.12);color:var(--cyan);border-color:rgba(251,191,36,.4)}
html[data-theme] .qoption.selected{background:rgba(251,191,36,.12)}
html[data-theme=light] .qoption.selected,html[data-theme=light] .iconbox{background:#fef3c7}
html[data-theme] .stepbox{background:rgba(251,191,36,.07)}
html[data-theme=light] .stepbox{background:#fffbeb}
html[data-theme] .chip{box-shadow:0 0 35px rgba(251,191,36,.3)}
html[data-theme] .trace{border-color:rgba(251,191,36,.25)}
@media (max-width:640px){html[data-theme] .hero{padding:22px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style>`;
const anchor = '<link rel="stylesheet" href="/spectrix-shell.css" data-sx-injected>';
for (const l of ['1A','1B','1C','1D','2A','2B','2C']) {
  const f = `public/digital/Digital_${l}.html`;
  let h = readFileSync(f, 'utf8'); const n = h.length;
  if (h.includes('<style id="sx-skin">')) h = h.replace(/<style id="sx-skin">[\s\S]*?<\/style>/, () => CSS);
  else {
    if (!h.includes(anchor)) throw new Error('anchor missing ' + f);
    h = h.replace(anchor, () => anchor + '\n' + CSS);
  }
  if (h.length !== n || !readFileSync(f, 'utf8').includes(CSS)) writeFileSync(f, h);
  console.log(l, 'delta', h.length - n);
}
