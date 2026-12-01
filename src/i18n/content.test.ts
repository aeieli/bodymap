import { describe, expect, it } from 'vitest';
import { loadBaseContent } from '../domain/schema';
import { loadContent, localize, overlayFiles, type Overlays } from './content';
import { ENABLED_LOCALES } from './locales';

const base = loadBaseContent();
const english = () => structuredClone(overlayFiles('en')) as { [K in keyof Overlays]: Record<string, Record<string, unknown>> };

describe('localized content', () => {
  it('loads every enabled language with every record translated', () => {
    for (const locale of ENABLED_LOCALES) expect(() => loadContent(locale), locale).not.toThrow();
  });

  it('keeps structure from the source and text from the overlay', () => {
    const en = loadContent('en');
    for (const [i, d] of en.diseases.entries()) {
      const source = base.diseases[i]!;
      expect(d.id).toBe(source.id);
      expect(d.regions).toEqual(source.regions);
      expect(d.pain).toEqual(source.pain);
      expect(d.departments).toEqual(source.departments);
      expect(d.symptoms.map((s) => s.symptom)).toEqual(source.symptoms.map((s) => s.symptom));
    }
    const hypertension = en.diseases.find((d) => d.id === 'hypertension')!;
    expect(hypertension.name).toMatch(/blood pressure/i);
    expect(JSON.stringify(en.diseases.map(({ review: _, ...d }) => d))).not.toMatch(/[一-鿿]/);
  });

  it('links English readers to the English MSD Manuals', () => {
    const en = loadContent('en');
    const urls = [...en.diseases.flatMap((d) => [d.msd.consumer, d.msd.professional, ...d.sources.map((s) => s.url)]), ...en.symptoms.map((s) => s.msd)];
    expect(urls.filter((u) => u?.includes('msdmanuals.cn'))).toEqual([]);
    expect(urls.filter((u) => u?.includes('msdmanuals.com')).length).toBeGreaterThan(40);
  });

  it('names a missing record, a missing field and an extra id', () => {
    const overlays = english();
    delete overlays.diseases.gerd;
    delete overlays.symptoms.headache!.aliases;
    overlays.exams['no-such-exam'] = { name: 'x', plain: 'y' };
    expect(() => localize(base, 'en', overlays)).toThrow(
      /en\/diseases\/gerd: missing translation[\s\S]*en\/symptoms\/headache: [\s\S]*aliases[\s\S]*en\/exams\/no-such-exam: no source record/,
    );
  });

  it('rejects a list that does not match the source item for item', () => {
    const overlays = english();
    (overlays.diseases.hypertension!.redFlags as string[]).pop();
    expect(() => localize(base, 'en', overlays)).toThrow(/en\/diseases\/hypertension: redFlags has 2 items, the source has 3/);
  });

  it('translates a symptom safety note sign for sign, and only where the source has one', () => {
    const missing = english();
    delete missing.symptoms['llq-pain']!.safety;
    expect(() => localize(base, 'en', missing)).toThrow(/en\/symptoms\/llq-pain: safety must be given exactly when the source has it/);
    const short = english();
    (short.symptoms['rlq-pain']!.safety as { redFlags: string[] }).redFlags.pop();
    expect(() => localize(base, 'en', short)).toThrow(/en\/symptoms\/rlq-pain: safety\.redFlags has 1 items, the source has 2/);
    const en = loadContent('en').symptoms.find((s) => s.id === 'llq-pain')!;
    expect(en.safety!.sources.map((s) => s.title)).toEqual(['NHS: Ectopic pregnancy', 'healthdirect: Ovarian torsion']);
    expect(en.safety!.review).toEqual(base.symptoms.find((s) => s.id === 'llq-pain')!.safety!.review);
  });

  it('rejects a Chinese MSD link in another language', () => {
    const overlays = english();
    (overlays.diseases.hypertension!.msd as Record<string, string>).consumer = 'https://www.msdmanuals.cn/home/x';
    expect(() => localize(base, 'en', overlays)).toThrow(/is not on msdmanuals\.com/);
  });

  it('holds everyday pain words to the language length limit and away from the term', () => {
    const overlays = english();
    const colic = overlays['pain-types'].colic! as { name: string; plain: { short: string; card: string[] } };
    colic.plain.short = 'A very long description of the pain';
    colic.plain.card[0] = `Like ${colic.name}`;
    expect(() => localize(base, 'en', overlays)).toThrow(/plain\.short is over 24 characters[\s\S]*must not use the term/);
  });

  it('rejects an unknown field so a typo cannot hide a missing one', () => {
    const overlays = english();
    overlays.exams.ecg!.plian = 'typo';
    expect(() => localize(base, 'en', overlays)).toThrow(/en\/exams\/ecg/);
  });
});
