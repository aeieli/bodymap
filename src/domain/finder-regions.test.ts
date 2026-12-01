import { describe, expect, it } from 'vitest';
import { REGION_GROUPS, regionName, regionsForView, viewToShow, type Facing } from './finder-regions';
import { REGIONS } from './regions';
import { SEXES } from './sex';
import { REGION_IDS, type RegionId } from './types';

const FACINGS: readonly Facing[] = ['front', 'back', 'left', 'right'];
const shown = (facing: Facing, sex: (typeof SEXES)[number] = 'male') => regionsForView(facing, sex).groups.flatMap((g) => g.regions);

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

  it('gives every region the side of the body it is on', () => {
    const bySide = (side: string) => REGION_IDS.filter((id) => REGIONS[id].side === side).sort();
    expect(bySide('back')).toEqual(['calf', 'heel', 'lower-back', 'neck', 'occiput', 'thigh-back', 'upper-back', 'buttock'].sort());
    expect(bySide('front')).toEqual(
      ['forehead', 'face-jaw', 'eye', 'throat', 'chest-center', 'chest-l', 'chest-r', 'epigastrium', 'ruq', 'luq', 'periumbilical', 'rlq', 'llq', 'suprapubic', 'groin', 'knee'].sort(),
    );
  });

  it('keeps every region one tap away from every side, on either body', () => {
    for (const sex of SEXES) {
      for (const facing of FACINGS) {
        const list = regionsForView(facing, sex);
        const all = [...list.groups.flatMap((g) => g.regions), ...list.other.regions];
        expect(all.sort(), `${sex} ${facing}`).toEqual([...REGION_IDS].sort());
        expect(list.groups.every((g) => g.regions.length > 0)).toBe(true);
      }
    }
  });

  it('lists the back of the body only from behind', () => {
    expect(shown('front')).toContain('rlq');
    expect(shown('front')).not.toContain('lower-back');
    expect(regionsForView('front', 'male').other.regions).toContain('lower-back');
    expect(shown('back')).toEqual(expect.arrayContaining<RegionId>(['lower-back', 'buttock', 'occiput', 'flank-l', 'flank-r']));
    expect(shown('back')).not.toContain('rlq');
    expect(regionsForView('back', 'female').heading).toBe('背面能看到的部位');
  });

  it('keeps the upper and lower back together under one heading', () => {
    for (const sex of SEXES) {
      const back = regionsForView('back', sex).groups.find((g) => g.regions.includes('upper-back'));
      expect(back?.regions, sex).toEqual(expect.arrayContaining<RegionId>(['upper-back', 'lower-back', 'flank-l', 'flank-r', 'buttock']));
    }
    expect(regionName('lower-back')).toMatch(/下背/);
  });

  it('shows one flank from the side: the two-sided regions on that side and those that stand for either side', () => {
    expect(shown('left')).toEqual(expect.arrayContaining<RegionId>(['shoulder-l', 'flank-l', 'wrist-hand-l', 'temple', 'elbow', 'head']));
    expect(shown('left')).not.toEqual(expect.arrayContaining<RegionId>(['shoulder-r']));
    expect(shown('left').filter((id) => /-r$|^r[lu]q$/.test(id))).toEqual([]);
    expect(shown('right')).toEqual(expect.arrayContaining<RegionId>(['shoulder-r', 'flank-r', 'arm-r', 'temple', 'elbow']));
    expect(shown('right').filter((id) => /-l(-inner)?$|^l[lu]q$/.test(id))).toEqual([]);
  });

  it('turns the body only when the chosen region is out of sight', () => {
    expect(viewToShow(REGIONS['lower-back'], 'front')).toBe('back');
    expect(viewToShow(REGIONS.rlq, 'back')).toBe('front');
    expect(viewToShow(REGIONS.rlq, 'front')).toBeNull();
    expect(viewToShow(REGIONS['flank-r'], 'back')).toBeNull();
    expect(viewToShow(REGIONS['flank-r'], 'left')).toBe('front');
  });
});
