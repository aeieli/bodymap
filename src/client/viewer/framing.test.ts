import { describe, expect, it } from 'vitest';
import { REGIONS } from '../../domain/regions';
import { frameRegions, MAX_DISTANCE, MIN_DISTANCE, VIEW_AZIMUTH, viewFor } from './framing';

const FOV = 30;

describe('viewFor', () => {
  it('faces the side most regions are on', () => {
    expect(viewFor([REGIONS.rlq])).toBe('front');
    expect(viewFor([REGIONS['lower-back'], REGIONS.buttock, REGIONS['thigh-back'], REGIONS.calf])).toBe('back');
    expect(viewFor([REGIONS['chest-center'], REGIONS['arm-l-inner']])).toBe('front');
    expect(viewFor([REGIONS['shoulder-l']])).toBe('front');
  });
});

describe('frameRegions', () => {
  it('aims at the centre of the regions from the chosen side', () => {
    const framing = frameRegions([REGIONS['lower-back'], REGIONS.calf], 1, FOV);
    expect(framing.view).toBe('back');
    expect(framing.azimuth).toBe(VIEW_AZIMUTH.back);
    const top = REGIONS['lower-back'].anchor[1] + REGIONS['lower-back'].radius;
    const bottom = REGIONS.calf.anchor[1] - REGIONS.calf.radius;
    expect(framing.target[1]).toBeCloseTo((top + bottom) / 2, 6);
  });

  it('fits the whole vertical extent inside the field of view', () => {
    const regions = [REGIONS['lower-back'], REGIONS.calf];
    const { distance, target } = frameRegions(regions, 1, FOV);
    const top = REGIONS['lower-back'].anchor[1] + REGIONS['lower-back'].radius;
    const visibleHalfHeight = distance * Math.tan((FOV * Math.PI) / 360);
    expect(visibleHalfHeight).toBeGreaterThan(top - target[1]);
  });

  it('backs off further on a narrow canvas when the regions are wide', () => {
    const regions = [REGIONS['shoulder-l'], REGIONS['shoulder-r']];
    expect(frameRegions(regions, 0.5, FOV).distance).toBeGreaterThan(frameRegions(regions, 2, FOV).distance);
  });

  it('keeps context around a small region and stays inside the orbit limits', () => {
    const eye = frameRegions([REGIONS.eye], 1, FOV);
    const whole = frameRegions([REGIONS['whole-body']], 0.6, FOV);
    expect(eye.distance).toBeGreaterThanOrEqual(MIN_DISTANCE);
    expect(whole.distance).toBeLessThanOrEqual(MAX_DISTANCE);
    expect(whole.distance).toBeGreaterThan(eye.distance);
  });

  it('honours an explicit view', () => {
    expect(frameRegions([REGIONS.rlq], 1, FOV, 'side').azimuth).toBe(VIEW_AZIMUTH.side);
  });

  it('frames the whole body when nothing is focused', () => {
    const framing = frameRegions([], 1, FOV);
    expect(framing.view).toBe('front');
    expect(framing.target[1]).toBeCloseTo(0.9, 6);
  });
});
