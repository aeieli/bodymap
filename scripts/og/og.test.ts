import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../../src/i18n/content';
import { OG_BUDGET } from '../../src/lib/og';

const PUBLIC = join(import.meta.dirname, '../../public');
const content = loadContent('zh');

/** Width and height of a lossy WebP, from its VP8 frame header. */
function webpSize(file: string): [number, number] {
  const bytes = readFileSync(file);
  if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 12, 16) !== 'VP8 ') throw new Error(`${file} is not a lossy WebP`);
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
}

describe('public/og share cards; rerun npm run og:build after a content change', () => {
  const expected = [
    'site.webp',
    ...content.diseases.map((d) => `disease/${d.id}.webp`),
    ...content.symptoms.map((s) => `symptom/${s.id}.webp`),
  ];

  it('has one card per disease and symptom and nothing else', () => {
    const present = ['site.webp', ...['disease', 'symptom'].flatMap((kind) => readdirSync(join(PUBLIC, 'og', kind)).map((f) => `${kind}/${f}`))];
    expect(present.sort()).toEqual([...expected].sort());
  });

  it.each(expected)('%s is 1200x630 and within budget', (file) => {
    const path = join(PUBLIC, 'og', file);
    expect(webpSize(path)).toEqual([1200, 630]);
    expect(statSync(path).size).toBeLessThanOrEqual(OG_BUDGET);
  });

  it('has the icon set the pages link to', () => {
    for (const icon of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'icon-300.png']) expect(existsSync(join(PUBLIC, icon)), icon).toBe(true);
  });
});
