import { describe, expect, it } from 'vitest';
import { closesSheet, projectedOffset, rubberband } from './sheet';

describe('closesSheet', () => {
  const height = 400;

  it('closes when dragged past half its height and let go still', () => {
    expect(closesSheet(220, 0, height)).toBe(true);
    expect(closesSheet(150, 0, height)).toBe(false);
  });

  it('closes on a short downward flick, judged by where the flick would end', () => {
    expect(projectedOffset(40, 1000)).toBeCloseTo(40 + 499, 0);
    expect(closesSheet(40, 1000, height)).toBe(true);
  });

  it('stays open when a long drag is flicked back up', () => {
    expect(closesSheet(260, -900, height)).toBe(false);
  });

  it('never closes from a pull upward', () => {
    expect(closesSheet(-30, 2000, height)).toBe(false);
  });
});

describe('rubberband', () => {
  it('follows less the further the sheet is pulled past its open place, and never as far as the finger', () => {
    const small = rubberband(20, 400);
    const large = rubberband(200, 400);
    expect(small).toBeGreaterThan(0);
    expect(small).toBeLessThan(20);
    expect(large / 200).toBeLessThan(small / 20);
  });
});
