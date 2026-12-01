// Flags content text that repeats a Chinese source page word for word.
//
//   node scripts/content/check-copying.mjs [--min N]
//
// Fetches every Chinese-language HTML source cited in src/content (msdmanuals.cn and other .cn pages),
// one request every 2 seconds, and reports each content string that shares a run of at least N
// characters (default 16, ignoring whitespace) with the page it cites. Exits 1 when anything is found.
// English sources are not checked here: the content is Chinese, so a copy from them would be a translation.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const args = process.argv.slice(2);
const minIndex = args.indexOf('--min');
const MIN = minIndex >= 0 ? Number(args[minIndex + 1]) : 16;
const GAP_MS = 2000;
// Not published: review notes are internal and sources/msd hold only titles and links.
const INTERNAL_KEYS = new Set(['sources', 'msd', 'review']);

const squash = (s) => s.replace(/\s+/g, '');

function pageText(html) {
  return squash(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;|&#160;/g, ' '),
  );
}

function strings(record) {
  const out = [];
  const walk = (value) => {
    if (typeof value === 'string') out.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') {
      for (const [key, v] of Object.entries(value)) if (!INTERNAL_KEYS.has(key)) walk(v);
    }
  };
  walk(record);
  return out;
}

function longestShared(text, page) {
  // Cited document titles 《…》 are names, not prose.
  const t = squash(text.replace(/《[^》]*》/g, '《》'));
  let best = '';
  for (let i = 0; i + MIN <= t.length; i++) {
    let len = MIN;
    if (!page.includes(t.slice(i, i + len))) continue;
    while (i + len < t.length && page.includes(t.slice(i, i + len + 1))) len++;
    if (len > best.length) best = t.slice(i, i + len);
  }
  return best;
}

const records = ['diseases', 'pain-types', 'vitals'].flatMap((file) =>
  JSON.parse(readFileSync(`${root}src/content/${file}.json`, 'utf8')).map((r) => ({ file, r })),
);
const isChinesePage = (url) => new URL(url).hostname.endsWith('.cn') && !url.endsWith('.pdf');
const urls = [...new Set(records.flatMap(({ r }) => r.sources.map((s) => s.url)).filter(isChinesePage))];

const pages = new Map();
for (const url of urls) {
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (content copy check)' } });
    if (res.ok) pages.set(url, pageText(await res.text()));
    else console.log(`skip ${res.status} ${url}`);
  } catch (error) {
    console.log(`skip ${error.message} ${url}`);
  }
  await new Promise((resolve) => setTimeout(resolve, GAP_MS));
}

let hits = 0;
for (const { file, r } of records) {
  for (const source of r.sources) {
    const page = pages.get(source.url);
    if (!page) continue;
    for (const text of strings(r)) {
      const shared = longestShared(text, page);
      if (shared) {
        hits++;
        console.log(`${file}/${r.id}: ${shared.length} chars shared with ${source.url}\n  ${shared}`);
      }
    }
  }
}
console.log(`checked ${pages.size}/${urls.length} pages, ${hits} shared runs of >= ${MIN} chars`);
process.exit(hits > 0 ? 1 : 0);
