import { describe, expect, it } from 'vitest';
import { ENABLED_LOCALES } from './locales';
import { ui } from './ui';
import { REGION_IDS } from '../domain/types';

// Every value at every path, so a language that drops a key (or turns a string into something else) fails here even
// where the type system was told to look away.
function shape(value: unknown, path = ''): string[] {
  if (typeof value === 'string') return [`${path}:string`];
  if (typeof value === 'function') return [`${path}:function`];
  if (value && typeof value === 'object') return Object.keys(value).sort().flatMap((key) => shape((value as Record<string, unknown>)[key], `${path}.${key}`));
  return [`${path}:${typeof value}`];
}

describe('interface dictionaries', () => {
  it('give every enabled language the same keys as the Chinese source', () => {
    const source = shape(ui('zh'));
    for (const locale of ENABLED_LOCALES) expect(shape(ui(locale)), locale).toEqual(source);
  });

  it('leave no string empty', () => {
    for (const locale of ENABLED_LOCALES) {
      const empty: string[] = [];
      const walk = (value: unknown, path: string) => {
        if (typeof value === 'string' && value.trim() === '') empty.push(path);
        else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
      };
      walk(ui(locale), locale);
      expect(empty).toEqual([]);
    }
  });

  it('name body regions in everyday words, not anatomy', () => {
    const zh = ui('zh').terms.regions;
    expect(zh.occiput).toBe('后脑勺');
    expect(REGION_IDS.map((id) => zh[id]).filter((name) => /皮节|耻骨|^脐周|胸骨/.test(name))).toEqual([]);
    const en = ui('en').terms.regions;
    expect(REGION_IDS.map((id) => en[id]).filter((name) => /quadrant|epigastri|suprapubic|occiput|dermatome|umbilic/i.test(name))).toEqual([]);
  });

  it('write dates the way each language does', () => {
    expect(ui('zh').site.trust.date('2026-12-01')).toBe('2026年12月1日');
    expect(ui('en').site.trust.date('2026-12-01')).toBe('December 1, 2026');
  });
});

describe('pain term comparison heading', () => {
  it('names the pair people search for', () => {
    expect(ui('zh').pain.page.confusable('放射痛', '牵涉痛')).toBe('放射痛和牵涉痛的区别');
    expect(ui('en').pain.page.confusable('Radiating pain', 'Referred pain')).toBe('Radiating pain vs referred pain: how to tell them apart');
  });
});
