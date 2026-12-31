// Joins the files in src into game.js: npm run build
// The files share one scope and are joined in the order of their names: the train set and the games, Neon Nagar, the start.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';

const list = dir => readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(f => `${dir}/${f}`);
const last = 'src/99-start.js';
const files = [...list('src').filter(f => f != last), ...list('src/neon-nagar'), last];
const code = files.map(f => readFileSync(f, 'utf8').trimEnd()).join('\n');

const page = `function trainSet() {
"use strict";
${code}
}
try {
  if (typeof THREE == 'undefined') throw Error('three.min.js is missing');
  trainSet();
} catch (e) {
  console.error(e);
  document.getElementById('hint').textContent = /webgl/i.test(e.message)
    ? 'This browser cannot show 3D. Try another browser or device.'
    : 'Something went wrong while building the set. Open the page again.';
  document.getElementById('load')?.remove();
}
`;

const { code: small } = transformSync(page, { minifyWhitespace: true, charset: 'utf8', legalComments: 'none' });
writeFileSync('game.js', small);

// a new version gets a new address, so that nobody plays with an old copy from the browser's memory
const stamp = f => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 10);
const html = readFileSync('index.html', 'utf8').replace(/(game\.js|style\.css)\?v=\w+/g, (_, f) => `${f}?v=${stamp(f)}`);
writeFileSync('index.html', html);
console.log(`${files.length} files, game.js ${(small.length / 1e6).toFixed(2)} MB`);
