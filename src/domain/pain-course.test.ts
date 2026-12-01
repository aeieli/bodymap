import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { courseFit, courseGlow, emergencyNotice, painLevelBand } from './pain-course';
import type { PainCourse, RegionId, Urgency } from './types';

const course = (min: number, max: number, onset: PainCourse['onset'], duration: PainCourse['duration']): PainCourse => ({
  severity: { min, max },
  onset,
  duration,
});
const heartAttack = [course(6, 10, 'sudden', ['minutes', 'hours'])];

describe('painLevelBand', () => {
  it('splits 0-10 into the three bands the slider describes', () => {
    expect([0, 3, 4, 6, 7, 10].map(painLevelBand)).toEqual(['mild', 'mild', 'moderate', 'moderate', 'severe', 'severe']);
  });
});

describe('courseFit', () => {
  it('matches a level inside the range, an onset and a duration the pain has', () => {
    expect(courseFit({ level: 8, onset: 'sudden', duration: 'hours' }, heartAttack, 'emergency')).toEqual({ level: 'match', onset: 'match', duration: 'match' });
  });

  it('marks answers that do not fit as mismatches', () => {
    expect(courseFit({ level: 9, onset: 'gradual', duration: 'months' }, [course(2, 6, 'sudden', ['days'])], 'routine')).toEqual({
      level: 'mismatch',
      onset: 'mismatch',
      duration: 'mismatch',
    });
  });

  it('leaves skipped questions and diseases without a course out', () => {
    expect(courseFit({ onset: 'sudden' }, heartAttack, 'emergency')).toEqual({ level: null, onset: 'match', duration: null });
    expect(courseFit({ level: 5, onset: 'sudden', duration: 'days' }, [], 'routine')).toEqual({ level: null, onset: null, duration: null });
  });

  it('fits when any one pain entry fits', () => {
    const two = [course(1, 3, 'gradual', ['weeks']), course(7, 9, 'sudden', ['minutes'])];
    expect(courseFit({ level: 8, onset: 'gradual', duration: 'minutes' }, two, 'routine')).toEqual({ level: 'match', onset: 'match', duration: 'match' });
  });

  it('says nothing about the level when the pain can be anything from none to the worst', () => {
    for (const level of [0, 5, 10]) expect(courseFit({ level }, [course(0, 10, 'gradual', ['months'])], 'routine').level, `level ${level}`).toBeNull();
    expect(courseFit({ level: 5 }, [course(0, 10, 'gradual', ['months']), course(6, 9, 'sudden', ['hours'])], 'routine').level).toBe('mismatch');
  });

  it('never counts low pain against an emergency, but does against other diseases', () => {
    for (const level of [0, 1, 2, 3, 5]) expect(courseFit({ level }, heartAttack, 'emergency').level, `level ${level}`).toBeNull();
    for (const urgency of ['soon', 'routine'] as const satisfies readonly Urgency[]) expect(courseFit({ level: 2 }, heartAttack, urgency).level).toBe('mismatch');
  });
});

describe('emergencyNotice', () => {
  const mi = { id: 'mi', regions: ['chest-center', 'upper-back'] as RegionId[], urgency: 'emergency' as const };
  const torsion = { id: 'torsion', regions: ['groin'] as RegionId[], urgency: 'emergency' as const };
  const reflux = { id: 'reflux', regions: ['chest-center'] as RegionId[], urgency: 'routine' as const };
  const gout = { id: 'gout', regions: ['ankle-foot'] as RegionId[], urgency: 'soon' as const };
  const all = [mi, torsion, reflux, gout];
  const ids = (notice: { diseases: { id: string }[] } | null) => notice?.diseases.map((d) => d.id);

  it('fires for sudden pain of 7 or more in the head, chest, back or belly', () => {
    expect(emergencyNotice({ region: 'chest-l', level: 7, onset: 'sudden' }, all)).toEqual({ area: 'chest', diseases: [mi] });
    expect(emergencyNotice({ region: 'mid-back', level: 10, onset: 'sudden' }, all)?.area).toBe('back');
    expect(ids(emergencyNotice({ region: 'groin', level: 9, onset: 'sudden' }, all))).toEqual(['torsion']);
    expect(emergencyNotice({ region: 'occiput', level: 8, onset: 'sudden' }, all)).toEqual({ area: 'head', diseases: [] });
  });

  it('stays quiet below 7, for pain that built up, without an answer, and in the arms and legs', () => {
    expect(emergencyNotice({ region: 'chest-center', level: 6, onset: 'sudden' }, all)).toBeNull();
    expect(emergencyNotice({ region: 'chest-center', level: 9, onset: 'hours' }, all)).toBeNull();
    expect(emergencyNotice({ region: 'chest-center', onset: 'sudden' }, all)).toBeNull();
    expect(emergencyNotice({ region: 'chest-center', level: 9 }, all)).toBeNull();
    expect(emergencyNotice({ region: 'ankle-foot', level: 9, onset: 'sudden' }, all)).toBeNull();
    expect(emergencyNotice({ region: 'knee-back', level: 9, onset: 'sudden' }, all)).toBeNull();
  });

  it('fires when no region was picked, listing the emergencies of all four areas', () => {
    expect(emergencyNotice({ region: null, level: 8, onset: 'sudden' }, all)).toEqual({ area: null, diseases: [mi, torsion] });
  });

  it('names the emergencies the content has for sudden severe chest and head pain', () => {
    const { diseases } = loadContent('zh');
    const chest = ids(emergencyNotice({ region: 'chest-center', level: 9, onset: 'sudden' }, diseases));
    expect(chest).toEqual(expect.arrayContaining(['myocardial-infarction', 'aortic-dissection']));
    expect(ids(emergencyNotice({ region: 'head', level: 9, onset: 'sudden' }, diseases))).toContain('stroke');
  });
});

describe('courseGlow', () => {
  const glow = (level?: number) => {
    const pattern = courseGlow('lower-back', level);
    if (pattern.kind !== 'steady') throw new Error(`expected a steady glow, got ${pattern.kind}`);
    return pattern;
  };

  it('lights the picked region brighter and breathes faster as the level rises', () => {
    const levels = [0, 3, 6, 10].map(glow);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i]!.level).toBeGreaterThan(levels[i - 1]!.level);
      expect(levels[i]!.breatheSec).toBeLessThan(levels[i - 1]!.breatheSec);
    }
    expect(glow(10)).toMatchObject({ region: 'lower-back', level: 1 });
  });

  it('keeps low levels dim and slow, and an unanswered level in between', () => {
    expect(glow(0).level).toBeLessThanOrEqual(0.3);
    expect(glow(0).breatheSec).toBeGreaterThanOrEqual(3.5);
    expect(glow().level).toBeGreaterThan(glow(3).level);
    expect(glow().level).toBeLessThan(glow(7).level);
  });
});
