import { describe, expect, it } from 'vitest';
import { REGIONS } from './regions';
import { REGION_IDS } from './types';

describe('REGIONS', () => {
  it('keys every region by its own id', () => {
    expect(Object.keys(REGIONS).sort()).toEqual([...REGION_IDS].sort());
    for (const id of REGION_IDS) expect(REGIONS[id].id).toBe(id);
  });

  // The model stands 1.71 m tall; anchors sit 5 mm outside the skin, so the heel's sole anchor dips just below y=0.
  it('keeps anchors inside the model body box with names filled', () => {
    for (const r of Object.values(REGIONS)) {
      expect(r.anchor[1]).toBeGreaterThanOrEqual(-0.01);
      expect(r.anchor[1]).toBeLessThanOrEqual(1.72);
      expect(Math.abs(r.anchor[0])).toBeLessThan(0.35);
      expect(r.zh.length).toBeGreaterThan(0);
      expect(r.en.length).toBeGreaterThan(0);
    }
  });

  it('puts front regions at +z, back regions at -z, and the body left at +x', () => {
    for (const r of Object.values(REGIONS)) {
      if (r.side === 'front') expect(r.anchor[2]).toBeGreaterThan(0);
      if (r.side === 'back') expect(r.anchor[2]).toBeLessThan(0);
    }
    expect(REGIONS['shoulder-l'].anchor[0]).toBeGreaterThan(0);
    expect(REGIONS['shoulder-r'].anchor[0]).toBeLessThan(0);
    expect(REGIONS.ruq.anchor[0]).toBeLessThan(0);
    expect(REGIONS.llq.anchor[0]).toBeGreaterThan(0);
  });

  it('orders the head above the chest above the abdomen above the feet', () => {
    const y = (id: keyof typeof REGIONS) => REGIONS[id].anchor[1];
    expect(y('head')).toBeGreaterThan(y('chest-center'));
    expect(y('chest-center')).toBeGreaterThan(y('periumbilical'));
    expect(y('periumbilical')).toBeGreaterThan(y('knee'));
    expect(y('knee')).toBeGreaterThan(y('ankle-foot'));
  });
});
