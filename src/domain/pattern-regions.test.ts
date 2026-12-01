import { describe, expect, it } from 'vitest';
import { patternRegions } from './pattern-regions';
import type { Pattern } from './types';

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
