// Maps every msdmanuals.cn link in src/content to the English page on msdmanuals.com with the same path, checks that
// the English page exists, and writes research/msd-en-map.json: { cnUrl: comUrl | null }. A null means the
// English page did not answer 200, so the English overlay leaves that link out rather than guess.
//
//   node scripts/content/map-msd-en.mjs           # check only links not yet in the map
//   node scripts/content/map-msd-en.mjs --all     # recheck every link
//
// msdmanuals.com publishes no rate limit. Requests go one at a time, INTERVAL_MS apart, and the run stops on the first
// 403 or 429 or after three server errors in a row.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const INTERVAL_MS = 2000;
const root = fileURLToPath(new URL('../../', import.meta.url));
const OUT = `${root}research/msd-en-map.json`;

const links = new Set();
for (const name of readdirSync(`${root}src/content`)) {
  if (!name.endsWith('.json')) continue;
  for (const [url] of readFileSync(`${root}src/content/${name}`, 'utf8').matchAll(/https:\/\/www\.msdmanuals\.cn[^"]*/g)) links.add(url);
}

const map = existsSync(OUT) && !process.argv.includes('--all') ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
const todo = [...links].sort().filter((url) => !(url in map));
const english = (url) => url.replace('https://www.msdmanuals.cn/', 'https://www.msdmanuals.com/').toLowerCase();
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let serverErrors = 0;
for (const [i, url] of todo.entries()) {
  if (i > 0) await sleep(INTERVAL_MS);
  const target = english(url);
  const response = await fetch(target, { headers: { 'User-Agent': 'Mozilla/5.0 (link check)' }, redirect: 'follow' });
  if (response.status === 403 || response.status === 429) {
    console.error(`stopping: ${response.status} on ${target}`);
    break;
  }
  serverErrors = response.status >= 500 ? serverErrors + 1 : 0;
  if (serverErrors >= 3) {
    console.error('stopping: three server errors in a row');
    break;
  }
  if (response.status >= 500) continue;
  map[url] = response.status === 200 ? target : null;
  console.log(`${response.status} ${target}`);
  writeFileSync(OUT, `${JSON.stringify(Object.fromEntries(Object.entries(map).sort()), null, 2)}\n`);
}
console.log(`${Object.values(map).filter(Boolean).length} of ${Object.keys(map).length} links have an English page`);
