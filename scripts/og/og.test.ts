import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../../src/i18n/content';
import { ENABLED_LOCALES } from '../../src/i18n/locales';
import { OG_BUDGET, ogCardKey } from '../../src/lib/og';

const PUBLIC = join(import.meta.dirname, '../../public');
const OG = join(PUBLIC, 'og');

/** Width and height of a lossy WebP, from its VP8 frame header. */
function webpSize(file: string): [number, number] {
  const bytes = readFileSync(file);
  if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 12, 16) !== 'VP8 ') throw new Error(`${file} is not a lossy WebP`);
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
}

describe('public/og share cards; rerun npm run og:build after a content change', () => {
  const expected = ENABLED_LOCALES.flatMap((locale) => {
    const content = loadContent(locale);
    const keys = ['site', ...content.diseases.map((d) => `disease/${d.id}`), ...content.symptoms.map((s) => `symptom/${s.id}`)];
    return keys.map((key) => `${ogCardKey(locale, key)}.webp`);
  });

  it('has no extra files', () => {
    const dirs = readdirSync(OG, { recursive: true, withFileTypes: true });
    const present = dirs.filter((entry) => !entry.isDirectory()).map((entry) => join(entry.parentPath, entry.name).slice(OG.length + 1));
    const expectedFiles = new Set(expected);
    expect(present.filter((file) => !expectedFiles.has(file))).toEqual([]);
  });

  it.each(expected)('%s is 1200x630 and within budget', (file) => {
    const path = join(OG, file);
    expect(existsSync(path), `Missing share card: ${file}`).toBe(true);
    expect(webpSize(path)).toEqual([1200, 630]);
    expect(statSync(path).size).toBeLessThanOrEqual(OG_BUDGET);
  });

  it('has the icon set the pages link to', () => {
    for (const icon of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'icon-300.png']) expect(existsSync(join(PUBLIC, icon)), icon).toBe(true);
  });
});
