// Screenshots pages at desktop and phone width with headless Chrome, to look at layouts.
// Usage: node scripts/seo/screenshots.mjs --origin http://127.0.0.1:4321 --out docs/img/seo /symptom/chest-pain/ ...
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { origin: { type: 'string', default: 'http://127.0.0.1:4321' }, out: { type: 'string', default: 'docs/img/seo' } },
});
const WIDTHS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'phone', width: 390, height: 844, mobile: true },
];

await mkdir(values.out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const path of positionals) {
    for (const size of WIDTHS) {
      const page = await browser.newPage({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1, isMobile: size.mobile, hasTouch: size.mobile });
      const errors = [];
      page.on('pageerror', (error) => errors.push(String(error)));
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      await page.goto(`${values.origin}${path}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(1500);
      const file = join(values.out, `${path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home'}-${size.name}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`${file}${errors.length ? `  console errors: ${errors.join(' | ')}` : ''}`);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
