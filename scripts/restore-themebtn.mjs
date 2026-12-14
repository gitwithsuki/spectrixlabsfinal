/* One-off: restore the per-lab theme buttons that the first injector run
   deleted from Analog 2A/2B/2C — now as hidden, inert elements so the labs'
   scripts (which bind $('themeBtn').onclick) keep working. Idempotent. */
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const ORIGINALS = {
  'analog/Analog_2A.html': '<button id="themeBtn" type="button" hidden tabindex="-1" aria-hidden="true" data-sx-suppressed>Theme: Auto</button>',
  'analog/Analog_2B.html': '<button id="themeBtn" type="button" hidden tabindex="-1" aria-hidden="true" data-sx-suppressed>Theme: Dark / Light</button>',
  'analog/Analog_2C.html': '<button id="themeBtn" type="button" hidden tabindex="-1" aria-hidden="true" data-sx-suppressed>Theme: Dark / Light</button>',
};

for (const [file, btn] of Object.entries(ORIGINALS)) {
  const path = join(root, 'public', file);
  const before = statSync(path).size;
  let html = readFileSync(path, 'utf8');
  if (html.includes('id="themeBtn"')) {
    console.log(`= ${file}: themeBtn already present`);
    continue;
  }
  // Insert right after the injected shell wrapper opening (inside body)
  html = html.replace(/(<body[^>]*>)/, `$1${btn}`);
  writeFileSync(path, html);
  const after = statSync(path).size;
  console.log(`+ ${file}: restored themeBtn (${before} -> ${after})`);
}
