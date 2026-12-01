import { describe, expect, it } from 'vitest';
import {
  evaluate,
  LANCINATE_FLASH_SEC,
  REBOUND_DECAY_SEC,
  REBOUND_PRESSED_LEVEL,
} from './evaluate';
import { REGIONS } from './regions';
import type { HotSpot, Pattern, PatternKind, PointerInput, RegionId, Vec3 } from './types';

const IDLE: PointerInput = { pressing: null, releasedAtSec: null };

const run = (pattern: Pattern, t: number, input: PointerInput = IDLE): HotSpot[] =>
  evaluate(pattern, REGIONS, t, input);

const only = (spots: HotSpot[]): HotSpot => {
  expect(spots).toHaveLength(1);
  return spots[0]!;
};

const intensityAt = (pattern: Pattern, t: number, input: PointerInput = IDLE): number => only(run(pattern, t, input)).intensity;

const peak = (spots: HotSpot[]): HotSpot =>
  spots.reduce((best, s) => (s.intensity > best.intensity ? s : best));

const dist = (a: Vec3, b: Vec3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

const sample = (from: number, to: number, step: number): number[] =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

const EXAMPLES: { [K in PatternKind]: Extract<Pattern, { kind: K }> } = {
  steady: { kind: 'steady', region: 'head', level: 0.6, breatheSec: 4 },
  pulse: { kind: 'pulse', region: 'temple', bpm: 72 },
  colic: { kind: 'colic', region: 'flank-r', periodSec: 10, restRatio: 0.3 },
  radiate: { kind: 'radiate', path: ['lower-back', 'buttock', 'thigh-back', 'calf', 'ankle-foot'], travelSec: 2 },
  referred: { kind: 'referred', source: 'chest-center', sourceMesh: 'heart', targets: ['arm-l-inner', 'face-jaw'], periodSec: 3 },
  migrate: { kind: 'migrate', from: 'periumbilical', to: 'rlq', durationSec: 12 },
  tender: { kind: 'tender', region: 'ruq' },
  rebound: { kind: 'rebound', region: 'rlq' },
  lancinate: { kind: 'lancinate', path: ['face-jaw', 'temple'], meanGapSec: 1.2 },
  squeeze: { kind: 'squeeze', region: 'chest-center', periodSec: 4 },
  burn: { kind: 'burn', region: 'epigastrium', flicker: 1 },
  spread: { kind: 'spread', region: 'skin-dermatome', periodSec: 3, maxRadius: 0.2 },
};

describe('evaluate, all kinds', () => {
  const presses: PointerInput[] = [IDLE, { pressing: 'rlq', releasedAtSec: null }, { pressing: null, releasedAtSec: 1 }];
  it.each(Object.values(EXAMPLES))('$kind keeps intensities in [0,1] and positions finite', (pattern) => {
    for (const input of presses) {
      for (const t of sample(0, 15, 0.01)) {
        const spots = run(pattern, t, input);
        expect(spots.length).toBeGreaterThan(0);
        for (const s of spots) {
          expect(s.intensity).toBeGreaterThanOrEqual(0);
          expect(s.intensity).toBeLessThanOrEqual(1);
          expect(s.radius).toBeGreaterThan(0);
          expect(s.position.every(Number.isFinite)).toBe(true);
        }
      }
    }
  });

  it.each(Object.values(EXAMPLES))('$kind is a pure function of t and input', (pattern) => {
    expect(run(pattern, 3.217, presses[2]!)).toEqual(run(pattern, 3.217, presses[2]!));
  });
});

describe('steady', () => {
  const p = EXAMPLES.steady;
  it('breathes slowly between a floor and the configured level', () => {
    const values = sample(0, 4, 0.05).map((t) => intensityAt(p, t));
    expect(Math.max(...values)).toBeCloseTo(0.6, 2);
    expect(Math.min(...values)).toBeGreaterThan(0.6 * 0.7);
    expect(Math.max(...values) - Math.min(...values)).toBeGreaterThan(0.1);
    expect(intensityAt(p, 1.3)).toBeCloseTo(intensityAt(p, 1.3 + 4), 9);
  });
});

describe('pulse', () => {
  const p = EXAMPLES.pulse;
  const beat = 60 / 72;
  it('rises sharply at each beat and decays before the next', () => {
    expect(intensityAt(p, 0.06 * beat)).toBeGreaterThan(0.95);
    expect(intensityAt(p, 0.06 * beat)).toBeGreaterThan(intensityAt(p, 0.5 * beat));
    expect(intensityAt(p, 0.9 * beat)).toBeLessThan(0.25);
    expect(intensityAt(p, 0.5 * beat)).toBeGreaterThan(intensityAt(p, 0.9 * beat));
  });
  it('repeats at the beat interval set by bpm', () => {
    for (const t of [0.03, 0.2, 0.7]) expect(intensityAt(p, t + 5 * beat)).toBeCloseTo(intensityAt(p, t), 6);
    expect(intensityAt({ ...p, bpm: 120 }, 0.06 * 0.5)).toBeGreaterThan(0.95);
  });
});

describe('colic', () => {
  const p = EXAMPLES.colic;
  const active = 10 * (1 - 0.3);
  it('builds to a crescendo then eases off within each wave', () => {
    const rising = intensityAt(p, 0.25 * active);
    const top = intensityAt(p, 0.5 * active);
    const falling = intensityAt(p, 0.85 * active);
    expect(top).toBeGreaterThan(0.95);
    expect(rising).toBeLessThan(top);
    expect(falling).toBeLessThan(top);
  });
  it('is near zero during the rest fraction', () => {
    for (const t of sample(active + 0.05, 9.95, 0.1)) expect(intensityAt(p, t)).toBeLessThan(0.1);
  });
  it('repeats every period', () => {
    for (const t of [1, 3.5, 8]) expect(intensityAt(p, t + 20)).toBeCloseTo(intensityAt(p, t), 6);
  });
});

describe('radiate', () => {
  const p = EXAMPLES.radiate;
  const anchors = p.path.map((id) => REGIONS[id].anchor);
  const nearest = (point: Vec3, ids: RegionId[]) => Math.min(...ids.map((id) => dist(point, REGIONS[id].anchor)));
  it('moves the peak along the path from the first anchors to the last', () => {
    const early = peak(run(p, 0.2 * p.travelSec));
    const late = peak(run(p, 0.8 * p.travelSec));
    expect(early.intensity).toBe(1);
    expect(late.intensity).toBe(1);
    expect(nearest(early.position, ['lower-back', 'buttock'])).toBeLessThan(nearest(late.position, ['lower-back', 'buttock']));
    expect(nearest(late.position, ['calf', 'ankle-foot'])).toBeLessThan(nearest(early.position, ['calf', 'ankle-foot']));
  });
  it('passes through each intermediate anchor rather than jumping between ends', () => {
    const peaks = sample(0, p.travelSec * 0.999, p.travelSec / 400).map((t) => peak(run(p, t)).position);
    for (const a of anchors) expect(Math.min(...peaks.map((q) => dist(q, a)))).toBeLessThan(0.01);
  });
  it('leaves a dimmer trail behind the peak', () => {
    const spots = run(p, 0.6 * p.travelSec).filter((s) => s.hue === 'sharp');
    const head = peak(spots);
    const trail = spots.filter((s) => s !== head);
    expect(trail.length).toBeGreaterThan(2);
    for (const s of trail) {
      expect(s.intensity).toBeLessThan(head.intensity);
      expect(dist(s.position, anchors[0]!)).toBeLessThan(dist(head.position, anchors[0]!) + 1e-9);
    }
  });
  it('starts over after travelSec', () => {
    expect(dist(peak(run(p, 0.1 * p.travelSec)).position, peak(run(p, 1.1 * p.travelSec)).position)).toBeLessThan(1e-9);
  });
});

describe('referred', () => {
  const p = EXAMPLES.referred;
  const sourceAt = (t: number) => run(p, t).find((s) => s.hue === 'source')!.intensity;
  const targetAt = (t: number) => run(p, t).find((s) => s.position === REGIONS['arm-l-inner'].anchor)!.intensity;
  it('lights the source organ and every distant skin target at once', () => {
    for (const t of sample(0, 3, 0.25)) {
      const spots = run(p, t);
      const source = spots.filter((s) => s.hue === 'source');
      expect(source.map((s) => s.position)).toEqual([REGIONS['chest-center'].anchor]);
      const targets = spots.filter((s) => s.hue !== 'source').map((s) => s.position);
      expect(targets).toEqual([REGIONS['arm-l-inner'].anchor, REGIONS['face-jaw'].anchor]);
      expect(Math.min(...spots.map((s) => s.intensity))).toBeGreaterThan(0);
    }
  });
  it('peaks at the targets slightly after the source', () => {
    const ts = sample(0, 2.999, 0.01);
    const argmax = (f: (t: number) => number) => ts.reduce((best, t) => (f(t) > f(best) ? t : best));
    const lag = argmax(targetAt) - argmax(sourceAt);
    expect(lag).toBeGreaterThan(0.1);
    expect(lag).toBeLessThan(p.periodSec / 2);
  });
});

describe('migrate', () => {
  const p = EXAMPLES.migrate;
  const at = (t: number) => {
    const [from, to] = run(p, t);
    return { from: from!.intensity, to: to!.intensity };
  };
  it('moves intensity from the first region to the second, then holds', () => {
    expect(at(0)).toEqual({ from: 1, to: 0 });
    const mid = at(6);
    expect(mid.from).toBeCloseTo(0.5);
    expect(mid.to).toBeCloseTo(0.5);
    expect(at(12)).toEqual({ from: 0, to: 1 });
    expect(at(40)).toEqual({ from: 0, to: 1 });
    expect(run(p, 0)[0]!.position).toEqual(REGIONS.periumbilical.anchor);
    expect(run(p, 0)[1]!.position).toEqual(REGIONS.rlq.anchor);
  });
});

describe('tender', () => {
  const p = EXAMPLES.tender;
  it('is silent until that region is pressed', () => {
    expect(intensityAt(p, 2)).toBe(0);
    expect(intensityAt(p, 2, { pressing: 'luq', releasedAtSec: null })).toBe(0);
    expect(intensityAt(p, 2, { pressing: null, releasedAtSec: 1.9 })).toBe(0);
    expect(intensityAt(p, 2, { pressing: 'ruq', releasedAtSec: null })).toBeGreaterThan(0.8);
  });
});

describe('rebound', () => {
  const p = EXAMPLES.rebound;
  const released = (at: number): PointerInput => ({ pressing: null, releasedAtSec: at });
  it('hurts more right after release than while pressing', () => {
    const pressing = intensityAt(p, 5, { pressing: 'rlq', releasedAtSec: null });
    expect(pressing).toBe(REBOUND_PRESSED_LEVEL);
    expect(intensityAt(p, 5.05, released(5))).toBeGreaterThan(0.9);
    expect(intensityAt(p, 5.05, released(5))).toBeGreaterThan(pressing * 3);
  });
  it('decays over about 1.5 s after release', () => {
    const curve = sample(5, 5 + REBOUND_DECAY_SEC, 0.1).map((t) => intensityAt(p, t, released(5)));
    for (let i = 1; i < curve.length; i++) expect(curve[i]!).toBeLessThan(curve[i - 1]!);
    expect(intensityAt(p, 5 + REBOUND_DECAY_SEC, released(5))).toBeLessThan(0.1);
    expect(intensityAt(p, 5 + 0.5, released(5))).toBeGreaterThan(0.2);
  });
  it('is zero before any press', () => {
    expect(intensityAt(p, 3)).toBe(0);
  });
});

describe('lancinate', () => {
  const p = EXAMPLES.lancinate;
  const step = 0.002;
  const ts = sample(0, 300, step);
  const lit = ts.map((t) => peak(run(p, t)).intensity > 0);
  const flashes: { start: number; end: number }[] = [];
  lit.forEach((on, i) => {
    if (on && !lit[i - 1]) flashes.push({ start: ts[i]!, end: ts[i]! });
    if (on) flashes[flashes.length - 1]!.end = ts[i]!;
  });
  const gaps = flashes.slice(1).map((f, i) => f.start - flashes[i]!.start);

  it('flashes for less than 150 ms each time', () => {
    expect(flashes.length).toBeGreaterThan(200);
    for (const f of flashes) expect(f.end - f.start + step).toBeLessThan(0.15);
    expect(LANCINATE_FLASH_SEC).toBeLessThan(0.15);
  });
  it('spaces flashes by a mean of meanGapSec with irregular gaps', () => {
    const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    expect(mean).toBeGreaterThan(p.meanGapSec * 0.95);
    expect(mean).toBeLessThan(p.meanGapSec * 1.05);
    const sd = Math.sqrt(gaps.reduce((a, g) => a + (g - mean) ** 2, 0) / gaps.length);
    expect(sd).toBeGreaterThan(0.15 * p.meanGapSec);
  });
  it('lights the whole path during a flash', () => {
    const t = flashes[3]!.start + 0.01;
    const spots = run(p, t);
    expect(spots.every((s) => s.intensity > 0.5)).toBe(true);
    expect(spots[0]!.position).toEqual(REGIONS['face-jaw'].anchor);
    expect(spots[spots.length - 1]!.position).toEqual(REGIONS.temple.anchor);
  });
});

describe('squeeze', () => {
  const p = EXAMPLES.squeeze;
  const ringAt = (t: number) => only(run(p, t));
  it('draws a ring that contracts then relaxes each period', () => {
    expect(ringAt(0).shape).toBe('ring');
    expect(ringAt(2).radius).toBeLessThan(ringAt(0).radius * 0.6);
    expect(ringAt(1).radius).toBeLessThan(ringAt(0).radius);
    expect(ringAt(3).radius).toBeGreaterThan(ringAt(2).radius);
    expect(ringAt(4).radius).toBeCloseTo(ringAt(0).radius, 6);
    expect(ringAt(2).intensity).toBeGreaterThan(ringAt(0).intensity);
  });
});

describe('burn', () => {
  const p = EXAMPLES.burn;
  it('stays high while flickering quickly', () => {
    const values = sample(0, 3, 0.005).map((t) => intensityAt(p, t));
    expect(Math.min(...values)).toBeGreaterThan(0.55);
    expect(values.reduce((a, b) => a + b, 0) / values.length).toBeGreaterThan(0.75);
    let turns = 0;
    for (let i = 2; i < values.length; i++) {
      if ((values[i]! - values[i - 1]!) * (values[i - 1]! - values[i - 2]!) < 0) turns++;
    }
    expect(turns / 3).toBeGreaterThan(10);
  });
  it('holds steady when flicker is zero', () => {
    const calm = { ...p, flicker: 0 };
    expect(new Set(sample(0, 1, 0.01).map((t) => intensityAt(calm, t))).size).toBe(1);
  });
});

describe('spread', () => {
  const p = EXAMPLES.spread;
  const ringAt = (t: number) => run(p, t).find((s) => s.shape === 'ring')!;
  it('grows a ring from the region radius to maxRadius while fading', () => {
    expect(ringAt(0).radius).toBeCloseTo(REGIONS['skin-dermatome'].radius, 6);
    expect(ringAt(2.97).radius).toBeGreaterThan(0.199);
    const ts = sample(0, 2.95, 0.05);
    for (let i = 1; i < ts.length; i++) {
      expect(ringAt(ts[i]!).radius).toBeGreaterThan(ringAt(ts[i - 1]!).radius);
      expect(ringAt(ts[i]!).intensity).toBeLessThan(ringAt(ts[i - 1]!).intensity);
    }
    expect(ringAt(2.97).intensity).toBeLessThan(0.05);
  });
});
