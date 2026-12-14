// Idempotent: swaps the old waveform icon in lab headers / hub headers for the bulb logo image.
import fs from 'node:fs';
import path from 'node:path';
const root = new URL('../public/', import.meta.url).pathname;
const dirs = ['analog', 'digital'];
let n = 0;
for (const d of dirs) {
  for (const f of fs.readdirSync(path.join(root, d)).filter((x) => x.endsWith('.html'))) {
    const p = path.join(root, d, f);
    let s = fs.readFileSync(p, 'utf8');
    const o = s;
    s = s.replace(/(<span class="sx-logo-mark" aria-hidden="true">)[\s\S]*?(<\/span>)/, '$1<img src="/spectrix-logo.svg" alt="" width="22" height="30"/>$2');
    s = s.replace(/(<span class="logo-mark" aria-hidden="true">)[\s\S]*?(<\/span>)/, '$1<img src="/spectrix-logo.svg" alt="" width="26" height="35"/>$2');
    if (s !== o) { fs.writeFileSync(p, s); n++; }
  }
}
console.log('updated', n, 'files');
