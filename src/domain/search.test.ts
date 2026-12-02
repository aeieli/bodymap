import { describe, expect, it } from 'vitest';
import { ui } from '../i18n/ui';
import type { ChapterId } from './chapters';
import { loadContent } from '../i18n/content';
import { buildSearchIndex, normalise, search, searchTarget } from './search';

const content = loadContent('zh');
const entries = buildSearchIndex(content, content.index, (id) => ui('zh').terms.chapters[id as ChapterId], 'zh');
const top = (text: string, n = 3) => search(entries, text).slice(0, n).map((e) => `${e.kind}:${e.id}`);

describe('search', () => {
  it('treats 疼 and 痛 as the same word', () => {
    expect(top('胃疼', 1)).toEqual(['symptom:epigastric-pain']);
    expect(top('胃痛', 1)).toEqual(['symptom:epigastric-pain']);
    expect(top('腰子痛', 1)).toEqual(['symptom:flank-pain']);
  });

  it('finds a symptom named inside a sentence', () => {
    expect(top('右下腹痛了两天', 1)).toEqual(['symptom:rlq-pain']);
  });

  it('finds a disease by a name inside its brackets and links to its page', () => {
    const [hit] = search(entries, '冻结肩');
    expect(hit).toMatchObject({ kind: 'disease', id: 'frozen-shoulder', href: '/zh/disease/frozen-shoulder/' });
  });

  it('lists an exact symptom before diseases that merely contain the word', () => {
    expect(top('头痛', 1)).toEqual(['symptom:headache']);
    expect(search(entries, '头痛')[0]?.href).toBe('/zh/find/?s=headache');
    expect(top('下腹痛', 1)).toEqual(['symptom:lower-abdominal-pain']);
  });

  it('finds a pain term by its Chinese name', () => {
    expect(top('放射痛')).toContain('pain:radiating-pain');
  });

  it('returns nothing for blank input or text no entry contains', () => {
    expect(search(entries, '  ')).toEqual([]);
    expect(search(entries, '量子纠缠')).toEqual([]);
  });
});

describe('searchTarget', () => {
  it('opens the finder on a symptom someone typed in their own words', () => {
    expect(searchTarget(entries, '右下腹痛了两天')).toBe('/zh/find/?s=rlq-pain');
    expect(searchTarget(entries, '右下腹痛')).toBe('/zh/find/?s=rlq-pain');
  });

  it('opens a disease page for a disease name and gives up on gibberish', () => {
    expect(searchTarget(entries, '肾结石')).toBe('/zh/disease/kidney-stone/');
    expect(searchTarget(entries, 'zzzz')).toBeNull();
  });
});

describe('English search', () => {
  const en = loadContent('en');
  const english = buildSearchIndex(en, en.index, (id) => ui('en').terms.chapters[id as ChapterId], 'en');

  it('finds symptoms by everyday words and links to the English finder', () => {
    expect(searchTarget(english, 'chest pain')).toBe('/find/?s=chest-pain');
    expect(search(english, 'Stomach ache').some((e) => e.kind === 'symptom')).toBe(true);
  });

  it('finds a disease by its everyday name or the term in brackets', () => {
    expect(searchTarget(english, 'heart attack')).toBe('/disease/myocardial-infarction/');
    expect(searchTarget(english, 'renal colic')).toBe('/disease/kidney-stone/');
  });

  it('finds what a question is about when the whole question matches nothing', () => {
    expect(searchTarget(english, 'what is colic')).toBe('/pain/colic/');
    expect(searchTarget(english, 'what’s colic?')).toBe('/pain/colic/');
    expect(searchTarget(english, 'What does referred pain mean?')).toBe('/pain/referred-pain/');
    expect(search(english, 'what is the')).toEqual([]);
  });
});

describe('normalise', () => {
  it('ignores Latin accents, ß, hyphens and apostrophe styles', () => {
    expect(normalise('piedras en el riñón')).toBe(normalise('piedras en el rinon'));
    expect(normalise('mal à la tête')).toBe(normalise('mal a la tete'));
    expect(normalise('Fußschmerzen')).toBe(normalise('fussschmerzen'));
    expect(normalise('Typ-2-Diabetes')).toBe(normalise('typ 2 diabetes'));
    expect(normalise('ça bloque quand j’avale')).toBe(normalise("ca bloque quand j'avale"));
  });

  it('keeps Japanese voicing marks and Hangul intact', () => {
    expect(normalise('がん')).toBe('がん');
    expect(normalise('がん')).not.toBe(normalise('かん'));
    expect(normalise('두통')).toBe('두통');
  });
});
