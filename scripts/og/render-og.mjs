// Renders the 1200x630 share cards (one per disease, one per symptom, and the site card) with the live 3D viewer,
// through /dev/og/ in headless Chrome, and the icon set from public/favicon.svg.
// Usage: npm run og:build [-- --only disease/gout,symptom/headache --out dir]
import { mkdir, mkdtemp, readFile, rename, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';
import { OG_BUDGET } from '../../src/lib/og.ts';
import { fit, ROOT, run, sizeOf, startPreview } from '../lib/preview.mjs';

const PUBLIC = join(ROOT, 'public');
const CWEBP = '/opt/homebrew/bin/cwebp';
const MAGICK = '/opt/homebrew/bin/magick';
const PORT = 4331;
const KB = 1024;
const CARD_Q = [84, 78, 72, 66, 60];

const { values: args } = parseArgs({ options: { only: { type: 'string' }, out: { type: 'string' } } });
const only = args.only?.split(',');
if (only && !args.out) throw new Error('--only renders a subset and needs --out <dir>; a full run replaces public/og/.');

async function renderCards(browser, origin, out, scratch) {
  // Cards are drawn at 2x and scaled down, which smooths the model's edges and the type.
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  await page.goto(`${origin}/dev/og/`);
  await page.waitForFunction(() => document.body.dataset.ready || document.body.dataset.error, null, { timeout: 60_000 });
  const error = await page.evaluate(() => document.body.dataset.error);
  if (error) throw new Error(`/dev/og/: ${error}`);
  const keys = await page.evaluate(() => window.og.keys);
  const unknown = (only ?? []).filter((key) => !keys.includes(key));
  if (unknown.length) throw new Error(`Unknown cards: ${unknown.join(', ')}`);

  let total = 0;
  for (const key of only ?? keys) {
    await page.evaluate((k) => window.og.show(k), key);
    const png = join(scratch, `${key.replace('/', '-')}.png`);
    const scaled = join(scratch, `${key.replace('/', '-')}-1x.png`);
    await page.screenshot({ path: png });
    run(MAGICK, [png, '-filter', 'Lanczos', '-resize', '1200x630!', '-strip', scaled]);
    const file = join(out, `${key}.webp`);
    await mkdir(dirname(file), { recursive: true });
    const { bytes, quality } = await fit(CARD_Q, OG_BUDGET, async (q) => {
      run(CWEBP, ['-quiet', '-q', String(q), '-m', '6', '-sharp_yuv', scaled, '-o', file]);
      return sizeOf(file);
    });
    total += bytes;
    console.log(`${key.padEnd(36)} ${(bytes / KB).toFixed(0).padStart(3)} KB (q ${quality})`);
  }
  await page.close();
  console.log(`${(only ?? keys).length} cards, ${(total / KB / KB).toFixed(2)} MB`);
}

// The square icons fill their whole canvas with the brand tint, since iOS and WeChat crop or round them themselves.
const squareIcon = (svg) =>
  svg.replace('<circle cx="15" cy="15" r="14" fill="#E8F3FB"/>', '<rect width="30" height="30" fill="#E8F3FB"/>');

async function renderIcon(browser, svg, size, file, transparent) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: file, omitBackground: transparent });
  await page.close();
}

async function renderIcons(browser, out, scratch) {
  const svg = (await readFile(join(PUBLIC, 'favicon.svg'), 'utf8')).trim();
  if (!svg.includes('<circle cx="15" cy="15" r="14" fill="#E8F3FB"/>')) throw new Error('public/favicon.svg changed shape; update squareIcon()');
  await renderIcon(browser, squareIcon(svg), 180, join(out, 'apple-touch-icon.png'), false);
  await renderIcon(browser, squareIcon(svg), 300, join(out, 'icon-300.png'), false);
  const sizes = [16, 32, 48];
  for (const size of sizes) await renderIcon(browser, svg, size, join(scratch, `favicon-${size}.png`), true);
  run(MAGICK, [...sizes.map((size) => join(scratch, `favicon-${size}.png`)), join(out, 'favicon.ico')]);
  console.log('icons: apple-touch-icon.png 180, icon-300.png 300, favicon.ico 16/32/48');
}

async function main() {
  console.log('Building the site…');
  run('npx', ['astro', 'build']);
  const { stop, origin } = await startPreview(PORT, '/dev/og/');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const scratch = await mkdtemp(join(tmpdir(), 'bodymap-og-'));
  const out = args.out ? resolve(args.out) : join(PUBLIC, 'og.next');
  try {
    await rm(out, { recursive: true, force: true });
    await mkdir(out, { recursive: true });
    await renderCards(browser, origin, out, scratch);
    if (only) return;
    const icons = join(scratch, 'icons');
    await mkdir(icons);
    await renderIcons(browser, icons, scratch);
    for (const name of ['apple-touch-icon.png', 'icon-300.png', 'favicon.ico']) await rename(join(icons, name), join(PUBLIC, name));
    await rm(join(PUBLIC, 'og'), { recursive: true, force: true });
    await rename(out, join(PUBLIC, 'og'));
  } finally {
    await browser.close();
    stop();
    await rm(scratch, { recursive: true, force: true });
    if (!args.out) await rm(join(PUBLIC, 'og.next'), { recursive: true, force: true });
  }
}

await main();
