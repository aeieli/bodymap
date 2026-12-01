import { describe, expect, it } from 'vitest';
import { CONFUSABLE_SETS, confusableWith, PAIN_GROUPS } from './pain-groups';
import { loadContent } from '../i18n/content';

const { painTypes } = loadContent('zh');
const ids = new Set(painTypes.map((p) => p.id));

describe('pain dictionary groups', () => {
  it('name only pain types that exist', () => {
    const named = [...PAIN_GROUPS.flatMap((g) => g.painTypes), ...CONFUSABLE_SETS.flat()];
    expect(named.filter((id) => !ids.has(id))).toEqual([]);
  });

  it('compare radiating pain with the two terms the design puts beside it', () => {
    expect(confusableWith('radiating-pain').slice(0, 2)).toEqual(['referred-pain', 'spreading-pain']);
  });

  it('never compare a term with itself and list each other term once', () => {
    for (const { id } of painTypes) {
      const others = confusableWith(id);
      expect(others).not.toContain(id);
      expect(new Set(others).size).toBe(others.length);
    }
  });
});

describe('finder cards', () => {
  it('offer the self-recognisable pain types in a gap-free order', () => {
    const slots = painTypes.flatMap((p) => (p.pickable === undefined ? [] : [p.pickable])).sort((a, b) => a - b);
    expect(slots).toEqual(slots.map((_, i) => i + 1));
    expect(painTypes.filter((p) => p.pickable).map((p) => p.id)).toEqual(
      expect.arrayContaining(['colic', 'radiating-pain', 'migratory-shifting-pain', 'rebound-tenderness', 'burning-pain', 'crushing-pain', 'distending-pain', 'throbbing-pain', 'lancinating-pain', 'aching-pain']),
    );
  });
});
