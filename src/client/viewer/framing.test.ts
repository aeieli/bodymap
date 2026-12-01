import { describe, expect, it } from 'vitest';
import { REGIONS } from '../../domain/regions';
import { FACING_HYSTERESIS, facingFor, frameRegions, MAX_DISTANCE, MIN_DISTANCE, VIEW_AZIMUTH, viewFor } from './framing';

const FOV = 30;

describe('viewFor', () => {
  it('faces the side most regions are on', () => {
    expect(viewFor([REGIONS.rlq])).toBe('front');
    expect(viewFor([REGIONS['lower-back'], REGIONS.buttock, REGIONS['thigh-back'], REGIONS.calf])).toBe('back');
    expect(viewFor([REGIONS['chest-center'], REGIONS['arm-l-inner']])).toBe('front');
    expect(viewFor([REGIONS.temple])).toBe('side');
    expect(viewFor([REGIONS['skin-dermatome']])).toBe('side');
  });

  it('turns to the flank a two-sided region is on', () => {
    expect(viewFor([REGIONS['flank-r']])).toBe('side');
    expect(frameRegions([REGIONS['flank-r']], 1, FOV).azimuth).toBe(VIEW_AZIMUTH.right);
    expect(frameRegions([REGIONS['shoulder-l']], 1, FOV).azimuth).toBe(VIEW_AZIMUTH.left);
  });

  it('faces front when two-sided regions sit on the body axis', () => {
    expect(viewFor([REGIONS.head])).toBe('front');
    expect(viewFor([REGIONS['whole-body']])).toBe('front');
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
    expect(frameRegions([REGIONS.rlq], 1, FOV, 'side').azimuth).toBe(VIEW_AZIMUTH.right);
    expect(frameRegions([REGIONS.rlq], 1, FOV, 'back').azimuth).toBe(VIEW_AZIMUTH.back);
  });

  it('keeps a region at the crown or the sole framed on the body', () => {
    const head = frameRegions([REGIONS.head], 1, FOV);
    const visibleHalfHeight = (head.distance / 1.4) * Math.tan((FOV * Math.PI) / 360);
    expect(head.target[1] + visibleHalfHeight).toBeLessThan(1.75);
    const heel = frameRegions([REGIONS.heel], 1, FOV);
    expect(heel.target[1] - (heel.distance / 1.4) * Math.tan((FOV * Math.PI) / 360)).toBeGreaterThan(-0.04);
  });

  it('frames the whole body when nothing is focused', () => {
    const framing = frameRegions([], 1, FOV);
    expect(framing.view).toBe('front');
    expect(framing.target[1]).toBeCloseTo(0.9, 6);
  });
});

describe('facingFor', () => {
  const deg = (d: number) => (d * Math.PI) / 180;

  it('names the side the camera looks at', () => {
    expect(facingFor(0, 'front')).toBe('front');
    expect(facingFor(Math.PI, 'front')).toBe('back');
    expect(facingFor(-Math.PI, 'left')).toBe('back');
    expect(facingFor(VIEW_AZIMUTH.left, 'back')).toBe('left');
    expect(facingFor(VIEW_AZIMUTH.right, 'front')).toBe('right');
  });

  it('holds the current facing a little past the diagonal, so an orbit near 45 degrees does not flicker', () => {
    const justPast = deg(45) + FACING_HYSTERESIS / 2;
    expect(facingFor(justPast, 'front')).toBe('front');
    expect(facingFor(justPast, 'left')).toBe('left');
    expect(facingFor(deg(45) + FACING_HYSTERESIS + 0.01, 'front')).toBe('left');
    expect(facingFor(deg(180 + 50), 'back')).toBe('back');
    expect(facingFor(deg(-140), 'right')).toBe('right');
    expect(facingFor(deg(-160), 'right')).toBe('back');
  });
});
