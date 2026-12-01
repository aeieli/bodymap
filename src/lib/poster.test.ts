import { describe, expect, it } from 'vitest';
import { REGIONS } from '../domain/regions';
import { posterPoint } from './poster';

describe('posterPoint', () => {
  it('puts the head at the top centre and the heel near the bottom of the back still', () => {
    const head = posterPoint(REGIONS.head);
    expect(head.view).toBe('front');
    expect(head.left).toBeCloseTo(50, 0);
    expect(head.top).toBeLessThan(10);
    const heel = posterPoint(REGIONS.heel);
    expect(heel.view).toBe('back');
    expect(heel.top).toBeGreaterThan(95);
  });

  it('shows the right lower belly on the viewer left of the front still, and the left buttock on the viewer left of the back', () => {
    expect(posterPoint(REGIONS.rlq).left).toBeLessThan(50);
    expect(posterPoint(REGIONS.buttock).left).toBeLessThan(50);
  });
});
