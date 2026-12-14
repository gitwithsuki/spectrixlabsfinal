import { readFileSync, writeFileSync } from 'node:fs';

const file = 'public/analog/Analog_2C.html';
let html = readFileSync(file, 'utf8');
const before = html.length;

const ref = readFileSync('public/analog/Analog_1A.html', 'utf8');
const skin = ref.match(/<style id="sx-skin">\n([\s\S]*?)\n<\/style>/)?.[1];
if (!skin) throw new Error('sx-skin block not found in Analog_1A.html');

if (!html.includes('<style id="sx-skin">')) {
  const anchor = '<link rel="stylesheet" href="/spectrix-shell.css" data-sx-injected>';
  if (!html.includes(anchor)) throw new Error('shell link anchor not found');
  html = html.replace(
    anchor,
    anchor + '\n\n<style id="sx-skin">\n' + skin + '\n</style>\n'
  );
}

if (!/<body class="sx-lab">/.test(html)) {
  html = html.replace('<body>', '<body class="sx-lab">');
}

const dead = !/data-theme="dark"/.test(html.split('\n')[1] ?? '');
if (dead) throw new Error('data-theme missing on html tag');

writeFileSync(file, html);
console.log('2C size delta:', html.length - before, 'bytes');
