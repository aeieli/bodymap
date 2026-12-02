// Restamps src/content/lastmod.json: pages whose content changed since the last stamp get today's date (or --date).
// Usage: npm run seo:lastmod [-- --date 2026-12-01]
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { createServer } from 'vite';

const ROOT = resolve(import.meta.dirname, '../..');
const { values } = parseArgs({ options: { date: { type: 'string' } } });
const today = values.date ?? new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`--date must be YYYY-MM-DD, got ${today}`);

// The content modules are TypeScript with extensionless imports, so they load through Vite rather than plain Node.
const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, ws: false }, appType: 'custom' });
try {
  const { loadContent } = await vite.ssrLoadModule('/src/i18n/content.ts');
  const { sitePages } = await vite.ssrLoadModule('/src/lib/site-pages.ts');
  const { restamp, STAMPS } = await vite.ssrLoadModule('/src/lib/lastmod.ts');
  const { ENABLED_LOCALES } = await vite.ssrLoadModule('/src/i18n/locales.ts');
  const pages = ENABLED_LOCALES.flatMap((locale) => sitePages(loadContent(locale), locale));
  const next = restamp(pages, STAMPS, today);
  const changed = Object.keys(next).filter((path) => STAMPS[path]?.sha !== next[path].sha);
  const removed = Object.keys(STAMPS).filter((path) => !(path in next));
  const sorted = Object.fromEntries(Object.keys(next).sort().map((path) => [path, next[path]]));
  writeFileSync(resolve(ROOT, 'src/content/lastmod.json'), `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`seo:lastmod: ${changed.length} pages stamped ${today}, ${removed.length} removed, ${Object.keys(next).length} total`);
} finally {
  await vite.close();
}
