// Checks every built page for the on-page SEO rules: one h1, headings in order, a title and description that fit
// search results, an absolute canonical, share tags, descriptive link text, and noindex dev pages nobody links to.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../../dist/', import.meta.url).pathname;
const SITE = 'https://bodymap.safafish.com';
const SUFFIX = ' · 身体信号图鉴';
const GENERIC_LINKS = new Set(['看这个病', '查看', '更多', '点击这里', '这里', '详情', '查看来源']);

const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html') && !name.startsWith('__')) pages.push(path);
  }
};
walk(DIST);

const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const chars = (s) => [...s].length;
const meta = (html, attr, key) => new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`).exec(html)?.[1];
const problems = [];

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const route = `/${relative(DIST, file).replace(/index\.html$/, '')}`;
  const fail = (message) => problems.push(`${route}: ${message}`);
  const noindex = /<meta name="robots" content="noindex/.test(html);

  if (route.startsWith('/dev/')) {
    if (!noindex) fail('dev page without noindex');
    continue;
  }
  if (/href="\/dev\//.test(html)) fail('links to a /dev/ page');

  const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
  if (h1s.length !== 1) fail(`${h1s.length} h1 elements`);
  else if (!text(h1s[0][0])) fail('empty h1');

  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const firstH1 = levels.indexOf(1);
  if (levels.slice(0, firstH1).some((l) => l > 1)) fail('a heading comes before the h1');
  levels.forEach((level, i) => {
    if (i > 0 && level > levels[i - 1] + 1) fail(`heading jumps from h${levels[i - 1]} to h${level}`);
  });

  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
  const head = title.endsWith(SUFFIX) ? title.slice(0, -SUFFIX.length) : title;
  if (!title.endsWith(SUFFIX) && route !== '/') fail(`title "${title}" lacks the site name`);
  if (chars(head) > 30) fail(`title "${head}" is ${chars(head)} characters`);

  const description = meta(html, 'name', 'description') ?? '';
  if (chars(description) < 70 || chars(description) > 120) fail(`description is ${chars(description)} characters`);

  const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
  if (canonical !== `${SITE}${route === '/404.html' ? '/404/' : route}` && route !== '/404.html') fail(`canonical ${canonical}`);
  if (meta(html, 'name', 'applicable-device') !== 'pc,mobile') fail('no applicable-device');
  for (const key of ['og:title', 'og:description', 'og:url', 'og:image']) {
    if (!meta(html, 'property', key)) fail(`no ${key}`);
  }
  if (!meta(html, 'property', 'og:image')?.startsWith(SITE)) fail('og:image is not absolute');
  if (!meta(html, 'name', 'twitter:card')) fail('no twitter:card');

  for (const [, inner] of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
    const label = text(inner).replace(/[→\s]/g, '');
    if (GENERIC_LINKS.has(label)) fail(`link text "${label}" says nothing about where it goes`);
  }
}

const unique = [...new Set(problems)];
if (unique.length) {
  console.error(unique.join('\n'));
  console.error(`check:pages found ${unique.length} problems in ${pages.length} pages`);
  process.exit(1);
}
console.log(`check:pages ok: ${pages.length} pages`);
