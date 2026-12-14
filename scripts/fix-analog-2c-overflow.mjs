// Idempotent fix: Analog_2C horizontal overflow on narrow screens.
// The .tbl comparison tables had no horizontal scroll guard, so their
// min-content width (~660px) forced ~300px of sideways page scroll at 390px.
// Adds a display:block + overflow-x:auto rule for .tbl only.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'public/analog/Analog_2C.html';
const MARK = '.tbl{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}';
const ANCHOR =
  'table.tbl{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:8px}';

const before = readFileSync(FILE);
const css = before.toString('utf8');

if (css.includes(MARK)) {
  console.log('SKIP: fix already present');
  process.exit(0);
}

if (!css.includes(ANCHOR)) {
  console.error('ABORT: anchor rule not found — file layout changed, inspect manually');
  process.exit(1);
}

const next = css.replace(ANCHOR, `${ANCHOR}\n${MARK}`);
writeFileSync(FILE, next);
console.log(`OK: inserted rule; size ${before.length} -> ${Buffer.byteLength(next)} bytes (delta ${Buffer.byteLength(next) - before.length})`);
