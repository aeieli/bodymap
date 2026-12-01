import { describe, expect, it } from 'vitest';
import { evaluate } from '../../domain/evaluate';
import { REGIONS } from '../../domain/regions';
import type { Pattern } from '../../domain/types';
import { LOOP_FADE_SEC, MIGRATE_HOLD_SEC, patternRegions, playbackTime, pressRegion, stillSpots, stillTimes } from './playback';

const NO_INPUT = { pressing: null, releasedAtSec: null };
const sciatica: Pattern = { kind: 'radiate', path: ['lower-back', 'buttock', 'thigh-back', 'calf'], travelSec: 2.4 };
const migrate: Pattern = { kind: 'migrate', from: 'periumbilical', to: 'rlq', durationSec: 6 };

describe('patternRegions', () => {
  it('lists every region a pattern names, once', () => {
    expect(patternRegions(sciatica)).toEqual(['lower-back', 'buttock', 'thigh-back', 'calf']);
    expect(
      patternRegions({ kind: 'referred', source: 'chest-center', sourceMesh: 'left_ventricle', targets: ['chest-l', 'arm-l-inner'], periodSec: 3 }),
    ).toEqual(['chest-center', 'chest-l', 'arm-l-inner']);
    expect(patternRegions(migrate)).toEqual(['periumbilical', 'rlq']);
    expect(patternRegions({ kind: 'lancinate', path: ['face-jaw', 'face-jaw'], meanGapSec: 1 })).toEqual(['face-jaw']);
    expect(patternRegions({ kind: 'pulse', region: 'temple', bpm: 72 })).toEqual(['temple']);
  });
});

describe('pressRegion', () => {
  it('is the region for tender and rebound and null otherwise', () => {
    expect(pressRegion({ kind: 'rebound', region: 'rlq' })).toBe('rlq');
    expect(pressRegion({ kind: 'tender', region: 'epigastrium' })).toBe('epigastrium');
    expect(pressRegion(sciatica)).toBeNull();
  });
});

describe('playbackTime', () => {
  it('passes the clock through for periodic kinds', () => {
    expect(playbackTime(sciatica, 17.3)).toEqual({ t: 17.3, gain: 1 });
  });

  it('loops a migration after a hold and fades across the restart', () => {
    const loop = migrate.durationSec + MIGRATE_HOLD_SEC;
    expect(playbackTime(migrate, 3).t).toBe(3);
    expect(playbackTime(migrate, loop + 1).t).toBeCloseTo(1, 9);
    expect(playbackTime(migrate, migrate.durationSec + 0.5).t).toBeCloseTo(migrate.durationSec + 0.5, 9);
    expect(playbackTime(migrate, 3).gain).toBe(1);
    expect(playbackTime(migrate, loop - LOOP_FADE_SEC / 2).gain).toBeCloseTo(0.5, 9);
    expect(playbackTime(migrate, loop).gain).toBe(0);
  });
});

describe('stillTimes', () => {
  const peak = (p: Pattern) => Math.max(...stillSpots(p, REGIONS).map((s) => s.intensity));

  it('catches each periodic kind at full strength', () => {
    expect(peak({ kind: 'pulse', region: 'temple', bpm: 72 })).toBeGreaterThan(0.97);
    expect(peak({ kind: 'colic', region: 'flank-r', periodSec: 4, restRatio: 0.4 })).toBeGreaterThan(0.99);
    expect(peak({ kind: 'squeeze', region: 'chest-center', periodSec: 3 })).toBeGreaterThan(0.99);
    expect(peak({ kind: 'lancinate', path: ['face-jaw', 'face-jaw'], meanGapSec: 1.5 })).toBeGreaterThan(0.85);
  });

  it('shows a radiating pain at several points along its path', () => {
    const heads = stillSpots(sciatica, REGIONS).filter((s) => s.intensity === 1);
    expect(heads).toHaveLength(4);
    const heights = heads.map((s) => s.position[1]);
    expect(heights).toEqual([...heights].sort((a, b) => b - a));
  });

  it('shows both ends of a migration', () => {
    expect(stillTimes(migrate, REGIONS)).toEqual([0, migrate.durationSec]);
    const lit = stillSpots(migrate, REGIONS).filter((s) => s.intensity === 1);
    expect(lit.map((s) => s.position)).toEqual([REGIONS.periumbilical.anchor, REGIONS.rlq.anchor]);
  });

  it('agrees with evaluate at the chosen time', () => {
    const pattern: Pattern = { kind: 'steady', region: 'lower-back', level: 0.8, breatheSec: 5 };
    const [t] = stillTimes(pattern, REGIONS);
    expect(stillSpots(pattern, REGIONS)).toEqual(evaluate(pattern, REGIONS, t!, NO_INPUT));
  });
});
