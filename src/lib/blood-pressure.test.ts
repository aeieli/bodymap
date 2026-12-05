import { describe, expect, it } from 'vitest';
import { guideForLocale } from '../client/blood-pressure-guide';
import type { VitalBand } from '../domain/types';
import { ENABLED_LOCALES } from '../i18n/locales';
import { loadContent } from '../i18n/content';
import { bloodPressureCopy } from './blood-pressure-copy';
import { gradeBloodPressure, parseBloodPressure, readingOf } from './blood-pressure';

describe('parseBloodPressure', () => {
  it.each(['150/95', '150 95', '150-95', ' 150 / 95 '])('reads the complete pair %s', (text) => {
    expect(parseBloodPressure(text)).toEqual({ systolic: 150, diastolic: 95, pair: '150/95' });
  });

  it('preserves full-width digits and leading zeros in the displayed pair', () => {
    expect(parseBloodPressure('１５０／０９５')).toEqual({ systolic: 150, diastolic: 95, pair: '１５０/０９５' });
  });

  it.each([
    '120,75/60', '140/110,5', '90/140', '180.50/80', '150/95.5', '120.0/80', '1e2/80',
    'is 150/95 high?', 'My BP is 150/95.', '血压150／95高吗', 'oxygen saturation 95-99%',
    'pain for 10 20 days', 'colic', '38.5', '120/120', '900/95', '2024/11', '120/80/70',
  ])('rejects %s as a reading', (text) => {
    expect(parseBloodPressure(text)).toBeNull();
  });
});

describe('BP result guidance', () => {
  it('uses declared actions without treating a number in band prose as an instruction', () => {
    const { vitals, care } = loadContent('en');
    const bp = vitals.find((v) => v.id === 'blood-pressure')!;
    const fixture = { ...bp, bands: bp.bands.map((band): VitalBand => ({
      ...band, action: undefined, range: `Fixture text with ${care.emergencyNumber}.`,
    })) };
    expect(bloodPressureCopy(fixture, 'en', care).actions).toBeUndefined();
    fixture.bands[0] = { ...fixture.bands[0]!, action: { text: 'Fixture action', showInResult: true } };
    expect(bloodPressureCopy(fixture, 'en', care).actions).toEqual({ [fixture.bands[0]!.id]: 'Fixture action' });
  });
  it.each([['en', 'severe'], ['fr', 'hypertension'], ['fr', 'severe-hypertension'], ['ko', 'ko-stage-2']] as const)('carries the declared %s action for %s', (locale, band) => {
    const content = loadContent(locale);
    const bp = content.vitals.find((v) => v.id === 'blood-pressure')!;
    const guidance = bloodPressureCopy(bp, locale, content.care).actions?.[band];
    const selected = bp.bands.find((b) => b.id === band)!;
    expect(guidance).toBe(selected.action!.text);
    expect(guidance).toContain(content.care.emergencyNumber);
  });
  it.each(['fr', 'de', 'es', 'ja'] as const)('supplies local neutral guidance and the emergency number for %s', (locale) => {
    const { vitals, care } = loadContent(locale);
    const copy = bloodPressureCopy(vitals.find((v) => v.id === 'blood-pressure')!, locale, care);
    expect(copy.unclassified).toContain('{reading}');
    expect(copy.unclassified).toContain(care.emergencyNumber);
  });
});

describe('readingOf', () => {
  it('keeps the two typed numbers as they are and refuses impossible pairs', () => {
    expect(readingOf(150, 95)).toEqual({ systolic: 150, diastolic: 95 });
    expect(readingOf(95, 150)).toBeNull();
    expect(readingOf(55, 35)).toBeNull();
    expect(readingOf(180.5, 80)).toBeNull();
  });
});

describe('gradeBloodPressure', () => {
  const rule = loadContent('zh').vitals.find((v) => v.id === 'blood-pressure')!.bpRule!;
  const grade = (systolic: number, diastolic: number) => gradeBloodPressure({ systolic, diastolic }, rule);
  it('uses an explicitly declared default band even when there are no low thresholds', () => {
    const reading = { systolic: 110, diastolic: 65 };
    expect(gradeBloodPressure(reading, { defaultBand: 'baseline', thresholds: [] })).toEqual({ band: 'baseline', split: false });
  });
  it.each(ENABLED_LOCALES)('bundles the rule and band ids displayed by %s', (locale) => {
    const bp = loadContent(locale).vitals.find((v) => v.id === 'blood-pressure')!;
    expect(guideForLocale(locale)).toEqual({ rule: bp.bpRule, bandIds: bp.bands.map((b) => b.id) });
  });
  it.each(['fr', 'de', 'es', 'ja'] as const)('leaves open-ended low readings unclassified in %s', (locale) => {
    for (const [systolic, diastolic] of [[80, 45], [60, 30]] as const) {
      expect(gradeBloodPressure({ systolic, diastolic }, guideForLocale(locale).rule).band).toBeNull();
    }
  });
  it.each([['en', 'possible-low'], ['ko', 'ko-low'], ['zh', 'low']] as const)('keeps the numeric low band in %s', (locale, band) => {
    const rule = guideForLocale(locale).rule;
    for (const [systolic, diastolic] of [[80, 45], [60, 30]] as const) {
      expect(gradeBloodPressure({ systolic, diastolic }, rule).band).toBe(band);
    }
    expect(gradeBloodPressure({ systolic: 110, diastolic: 72 }, rule).band).toBe(rule.defaultBand);
  });
  it.each([
    [85, 55, 'low', false], [115, 75, 'normal', false], [120, 80, 'high-normal', false],
    [150, 95, 'grade-1', false], [165, 95, 'grade-2', true], [180, 110, 'grade-3', false],
    [150, 55, 'grade-1', true], [135, 101, 'grade-2', true], [119, 59, 'low', false],
  ] as const)('grades %i/%i under the Chinese rule', (top, bottom, band, split) => {
    expect(grade(top, bottom)).toEqual({ band, split });
  });
});
