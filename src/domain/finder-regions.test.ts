import { describe, expect, it } from 'vitest';
import { REGION_GROUPS, regionName } from './finder-regions';
import { REGION_IDS } from './types';

describe('finder region list', () => {
  it('lists every region exactly once', () => {
    const listed = REGION_GROUPS.flatMap((g) => g.regions);
    expect([...listed].sort()).toEqual([...REGION_IDS].sort());
  });

  it('uses everyday words instead of anatomical ones', () => {
    expect(regionName('occiput')).toBe('后脑勺');
    expect(regionName('suprapubic')).not.toMatch(/耻骨/);
    expect(REGION_IDS.map(regionName).filter((name) => /皮节|耻骨|^脐周|胸骨/.test(name))).toEqual([]);
  });
});
