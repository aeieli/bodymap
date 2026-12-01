import { describe, expect, it } from 'vitest';
import { REGIONS } from '../../domain/regions';
import { loadContent } from '../../i18n/content';
import type { HotSpot, Pattern, PatternKind } from '../../domain/types';
import { CLIP_FPS, CLIP_SHOTS, clipFrame, clipPlan, drawnSpots, frameSec, loopPeriodSec, MIN_CLIP_SEC } from './clip-plan';

const { painTypes } = loadContent('zh');
const VISIBLE = 1 / 255;

const total = (spots: readonly HotSpot[]) => spots.reduce((sum, spot) => sum + spot.intensity, 0);
const spotsAt = (pattern: Pattern, t: number) => drawnSpots(pattern, REGIONS, clipFrame(pattern, t));

function expectSameSpots(actual: readonly HotSpot[], expected: readonly HotSpot[]) {
  expect(actual.length).toBe(expected.length);
  actual.forEach((spot, i) => {
    const other = expected[i]!;
    expect([spot.hue, spot.shape]).toEqual([other.hue, other.shape]);
    expect(spot.intensity).toBeCloseTo(other.intensity, 9);
    expect(spot.radius).toBeCloseTo(other.radius, 9);
    spot.position.forEach((v, axis) => expect(v).toBeCloseTo(other.position[axis]!, 9));
  });
}

describe('clip loops', () => {
  it('cover every pattern kind through the content', () => {
    const kinds = new Set<PatternKind>(painTypes.map((p) => p.pattern.kind));
    expect([...kinds].sort()).toEqual(
      ['burn', 'colic', 'lancinate', 'migrate', 'pulse', 'radiate', 'rebound', 'referred', 'spread', 'squeeze', 'steady', 'tender'],
    );
  });

  it.each(painTypes.map((p) => [p.id, p.pattern] as const))('%s: the frame after the last one is the first one', (_, pattern) => {
    const plan = clipPlan(pattern, REGIONS);
    expectSameSpots(spotsAt(pattern, plan.durationSec), spotsAt(pattern, 0));
    expect(clipFrame(pattern, plan.durationSec).press).toBeCloseTo(clipFrame(pattern, 0).press, 9);
  });

  it('repeats short periods to at least MIN_CLIP_SEC and samples whole frames at CLIP_FPS', () => {
    const throb: Pattern = { kind: 'pulse', region: 'temple', bpm: 75 };
    const plan = clipPlan(throb, REGIONS);
    expect(plan.durationSec).toBeCloseTo(2.4, 9);
    expect(plan.frameCount).toBe(Math.round(2.4 * CLIP_FPS));
    expect(frameSec(plan, plan.frameCount)).toBeCloseTo(plan.durationSec, 9);
    const colic: Pattern = { kind: 'colic', region: 'flank-l', periodSec: 8, restRatio: 0.25 };
    expect(clipPlan(colic, REGIONS).durationSec).toBe(8);
    for (const { pattern } of painTypes) expect(clipPlan(pattern, REGIONS).durationSec).toBeGreaterThanOrEqual(MIN_CLIP_SEC - 1e-9);
  });

  it('starts and ends the press loops at rest, with the pain faded and the marker up', () => {
    for (const pattern of [{ kind: 'tender', region: 'rlq' }, { kind: 'rebound', region: 'rlq' }] satisfies Pattern[]) {
      const period = loopPeriodSec(pattern);
      const last = period - 1 / CLIP_FPS;
      expect(Math.max(...spotsAt(pattern, last).map((s) => s.intensity))).toBeLessThan(VISIBLE);
      expect(Math.max(...spotsAt(pattern, 0).map((s) => s.intensity))).toBeLessThan(VISIBLE);
      expect(clipFrame(pattern, last).press).toBeLessThan(0.01);
      expect(clipFrame(pattern, 0).press).toBe(0);
    }
  });

  it('plays a rebound as a mild press, then a sharp spike on release', () => {
    const rebound: Pattern = { kind: 'rebound', region: 'rlq' };
    const plan = clipPlan(rebound, REGIONS);
    const pressed = spotsAt(rebound, plan.posterSec - 0.1)[0]!;
    const released = spotsAt(rebound, plan.posterSec)[0]!;
    expect(clipFrame(rebound, plan.posterSec - 0.1).press).toBeGreaterThan(0.95);
    expect(pressed).toMatchObject({ hue: 'ache' });
    expect(pressed.intensity).toBeLessThan(0.3);
    expect(released).toMatchObject({ hue: 'sharp', intensity: 1 });
  });

  it('fades a migration out and in across the loop point', () => {
    const migrate: Pattern = { kind: 'migrate', from: 'periumbilical', to: 'rlq', durationSec: 8 };
    expect(total(spotsAt(migrate, 0))).toBe(0);
    expect(total(spotsAt(migrate, loopPeriodSec(migrate) - 0.01))).toBeLessThan(0.05);
  });
});

describe('posters', () => {
  it.each(
    painTypes.filter((p) => !['radiate', 'migrate', 'tender', 'rebound'].includes(p.pattern.kind)).map((p) => [p.id, p.pattern] as const),
  )('%s: the poster is at least as bright as every frame', (_, pattern) => {
    const plan = clipPlan(pattern, REGIONS);
    const poster = total(spotsAt(pattern, plan.posterSec));
    for (let i = 0; i < plan.frameCount; i++) expect(poster).toBeGreaterThanOrEqual(total(spotsAt(pattern, frameSec(plan, i))) - 1e-9);
  });

  it('shows a press pattern while it hurts', () => {
    for (const { pattern } of painTypes.filter((p) => p.pattern.kind === 'tender')) {
      expect(total(spotsAt(pattern, clipPlan(pattern, REGIONS).posterSec))).toBeGreaterThan(0.5);
    }
  });
});

describe('CLIP_SHOTS', () => {
  it('names only pain types that exist', () => {
    const ids = new Set(painTypes.map((p) => p.id));
    expect(Object.keys(CLIP_SHOTS).filter((id) => !ids.has(id))).toEqual([]);
  });
});
