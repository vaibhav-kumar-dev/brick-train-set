// Plays the page in a browser without a window and looks for errors: npm test
// First time: npx playwright install chromium. Without a graphics card this takes a few minutes.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml'
};
const server = createServer(async (q, a) => {
  const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
  try {
    const data = await readFile(join(root, path.endsWith('/') ? path + 'index.html' : path));
    a.writeHead(200, { 'content-type': types[extname(path)] || 'text/html' }).end(data);
  } catch {
    a.writeHead(404).end();
  }
}).listen(0);
const address = `http://localhost:${server.address().port}/`;

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let failed = 0;
const check = (name, ok, more = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${more ? ' (' + more + ')' : ''}`);
};

// opens the page and collects everything that goes wrong in it
async function open(options) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const errors = [];
  page.on('console', m => m.type() == 'error' && errors.push(m.text()));
  page.on('pageerror', e => errors.push(e.message));
  page.on('requestfailed', r => errors.push('not loaded: ' + r.url()));
  page.on('response', r => r.status() >= 400 && errors.push(`${r.status()}: ${r.url()}`));
  const elsewhere = [];
  page.on('request', r => !r.url().startsWith(address) && !/^(blob|data):/.test(r.url()) && elsewhere.push(r.url()));
  await page.goto(address);
  await page.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 120000 });
  return { context, page, errors, elsewhere };
}
const riding = page => page.evaluate(() => document.body.classList.contains('riding'));

const screens = { computer: { viewport: { width: 1100, height: 700 } }, phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };
for (const [name, options] of Object.entries(screens)) {
  const { context, page, errors, elsewhere } = await open(options);
  await page.waitForSelector('#opcity', { state: 'visible', timeout: 60000 });
  check(`${name}: start screen`, !errors.length, errors[0]);

  await page.evaluate(() => document.querySelector('#opcity').click());
  await page.waitForFunction(() => document.body.classList.contains('nagar') && document.querySelector('#n-load') == null, null, { timeout: 180000 });
  await page.waitForTimeout(4000);
  check(`${name}: Neon Nagar opens`, !errors.length, errors[0]);
  check(`${name}: nothing comes from other servers`, !elsewhere.length, elsewhere[0]);
  await context.close();
}

// every game in the Games window starts and stops
{
  const { context, page, errors } = await open(screens.computer);
  await page.evaluate(() => document.querySelector('#playbig').click());
  await page.waitForTimeout(2500);
  const games = await page.evaluate(() => {
    document.querySelector('#gamesbtn').click();
    return [...document.querySelectorAll('#gamegrid button')].map(b => b.dataset.g).filter(g => !['nagar', 'boss', 'cine'].includes(g));
  });
  await page.evaluate(() => document.querySelector('#closegames').click());
  for (const game of games) {
    await page.evaluate(g => { document.querySelector('#gamesbtn').click(); document.querySelector(`#gamegrid [data-g=${g}]`).click() }, game);
    await page.waitForTimeout(1500);
    const started = await riding(page);
    await page.evaluate(() => document.querySelector('#leave').click());
    await page.waitForTimeout(500);
    check(`game: ${game}`, started && !(await riding(page)) && !errors.length, errors[0]);
    errors.length = 0;
  }
  await context.close();
}

await browser.close();
server.close();
console.log(failed ? `${failed} things went wrong` : 'All good');
process.exit(failed ? 1 : 0);
