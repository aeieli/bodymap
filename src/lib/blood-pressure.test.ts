import { describe, expect, it } from 'vitest';
import { guideForLocale } from '../client/blood-pressure-guide';
import { ENABLED_LOCALES } from '../i18n/locales';
import { loadContent } from '../i18n/content';
import { bloodPressureCopy } from './blood-pressure-copy';
import { gradeBloodPressure, parseBloodPressure, readingOf } from './blood-pressure';

describe('parseBloodPressure', () => {
  it('reads a reading written the usual ways, inside a question too', () => {
    expect(parseBloodPressure('150/95')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('is 150/95 high?')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('My BP is 150/95.')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('血压150／95高吗')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('150 95')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('150-95')).toEqual({ systolic: 150, diastolic: 95 });
  });

  it('takes the larger number as the top one when they are swapped', () => {
    expect(parseBloodPressure('95/150')).toEqual({ systolic: 150, diastolic: 95 });
  });

  it('reads full-width digits and slashes', () => {
    expect(parseBloodPressure('１５０／９５')).toEqual({ systolic: 150, diastolic: 95 });
  });

  it('rejects text that is not a blood pressure', () => {
    expect(parseBloodPressure('180.50/80')).toBeNull();
    expect(parseBloodPressure('150/95.5')).toBeNull();
    expect(parseBloodPressure('oxygen saturation 95-99%')).toBeNull();
    expect(parseBloodPressure('pain for 10 20 days')).toBeNull();
    expect(parseBloodPressure('colic')).toBeNull();
    expect(parseBloodPressure('38.5')).toBeNull();
    expect(parseBloodPressure('120/120')).toBeNull();
    expect(parseBloodPressure('900/95')).toBeNull();
    expect(parseBloodPressure('2024/11')).toBeNull();
  });
});

describe('BP result guidance', () => {
  it.each([['en', 'severe'], ['ko', 'ko-stage-2']] as const)('carries the edition’s conditional emergency action for %s', (locale, band) => {
    const content = loadContent(locale);
    const bp = content.vitals.find((v) => v.id === 'blood-pressure')!;
    const guidance = bloodPressureCopy(bp, locale, content.care).actions?.[band];
    const selected = bp.bands.find((b) => b.id === band)!;
    expect(guidance).toContain(locale === 'en' ? selected.range : selected.feelings.at(-1));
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
    expect(gradeBloodPressure({ systolic: 80, diastolic: 45 }, rule).band).toBe(band);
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
