import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { gradeBloodPressure, parseBloodPressure } from './blood-pressure';

describe('parseBloodPressure', () => {
  it('reads a reading written the usual ways, inside a question too', () => {
    expect(parseBloodPressure('150/95')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('is 150/95 high?')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('血压150／95高吗')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('150 95')).toEqual({ systolic: 150, diastolic: 95 });
    expect(parseBloodPressure('150-95')).toEqual({ systolic: 150, diastolic: 95 });
  });

  it('takes the larger number as the top one when they are swapped', () => {
    expect(parseBloodPressure('95/150')).toEqual({ systolic: 150, diastolic: 95 });
  });

  it('rejects text that is not a blood pressure', () => {
    expect(parseBloodPressure('colic')).toBeNull();
    expect(parseBloodPressure('38.5')).toBeNull();
    expect(parseBloodPressure('120/120')).toBeNull();
    expect(parseBloodPressure('900/95')).toBeNull();
    expect(parseBloodPressure('2024/11')).toBeNull();
  });
});

describe('gradeBloodPressure', () => {
  it('grades by the Chinese 2024 guideline bands', () => {
    expect(gradeBloodPressure({ systolic: 85, diastolic: 55 })).toMatchObject({ band: 0 });
    expect(gradeBloodPressure({ systolic: 115, diastolic: 75 })).toMatchObject({ band: 1, split: false });
    expect(gradeBloodPressure({ systolic: 125, diastolic: 75 })).toMatchObject({ band: 2 });
    expect(gradeBloodPressure({ systolic: 150, diastolic: 95 })).toMatchObject({ band: 3, split: false });
    expect(gradeBloodPressure({ systolic: 165, diastolic: 95 })).toMatchObject({ band: 4, split: true });
    expect(gradeBloodPressure({ systolic: 182, diastolic: 112 })).toMatchObject({ band: 5 });
  });

  it('uses the higher band when the two numbers disagree, even with a low bottom number', () => {
    expect(gradeBloodPressure({ systolic: 150, diastolic: 55 })).toEqual({ band: 3, split: true });
    expect(gradeBloodPressure({ systolic: 135, diastolic: 101 })).toEqual({ band: 4, split: true });
  });

  it('matches the order of the blood pressure bands in the content', () => {
    const bands = loadContent('zh').vitals.find((v) => v.id === 'blood-pressure')!.bands;
    expect(bands.map((b) => b.severity)).toEqual(['low', 'normal', 'elevated', 'high', 'high', 'high', 'critical']);
  });
});
