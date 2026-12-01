import { describe, expect, it } from 'vitest';
import type { HotSpot } from '../../domain/types';
import { createPackedSpots, HUE_INDEX, MAX_SPOTS, packHotSpots, peakIntensity, SHAPE_INDEX } from './hot-spots';

const spot = (intensity: number, x = 0, hue: HotSpot['hue'] = 'ache', shape: HotSpot['shape'] = 'glow'): HotSpot => ({
  position: [x, 1, 0.1],
  radius: 0.05,
  intensity,
  hue,
  shape,
});

describe('packHotSpots', () => {
  it('writes position, radius, intensity, hue and shape into the slot layout', () => {
    const packed = packHotSpots([{ ...spot(0.8, 0.25, 'source', 'ring'), radius: 0.07 }], createPackedSpots());
    expect(packed.count).toBe(1);
    expect([...packed.posRadius.slice(0, 4)]).toEqual([0.25, 1, Math.fround(0.1), Math.fround(0.07)]);
    expect([...packed.params.slice(0, 4)]).toEqual([Math.fround(0.8), HUE_INDEX.source, SHAPE_INDEX.ring, 0]);
  });

  it('keeps the brightest spots when there are more than the shader holds', () => {
    const spots = Array.from({ length: 24 }, (_, i) => spot((i + 1) / 24, i));
    const packed = packHotSpots(spots, createPackedSpots());
    expect(packed.count).toBe(MAX_SPOTS);
    const kept = Array.from({ length: MAX_SPOTS }, (_, i) => packed.posRadius[i * 4]);
    expect(kept).toEqual(Array.from({ length: MAX_SPOTS }, (_, i) => 23 - i));
  });

  it('drops invisible spots and clears slots a previous frame used', () => {
    const packed = createPackedSpots();
    packHotSpots([spot(1, 1), spot(0.9, 2), spot(0.8, 3)], packed);
    packHotSpots([spot(0.5, 4), spot(0, 5)], packed);
    expect(packed.count).toBe(1);
    expect(packed.posRadius[0]).toBe(4);
    expect([...packed.posRadius.slice(4)].every((v) => v === 0)).toBe(true);
    expect([...packed.params.slice(4)].every((v) => v === 0)).toBe(true);
  });

  it('scales intensities by the gain before ranking and culling', () => {
    const packed = packHotSpots([spot(1), spot(0.002, 1)], createPackedSpots(), 0.5);
    expect(packed.count).toBe(1);
    expect(packed.params[0]).toBe(0.5);
  });
});

describe('peakIntensity', () => {
  it('returns the strongest spot of the asked hue only', () => {
    expect(peakIntensity([spot(0.9, 0, 'ache'), spot(0.4, 0, 'source'), spot(0.6, 0, 'source')], 'source')).toBe(0.6);
    expect(peakIntensity([spot(0.9, 0, 'ache')], 'source')).toBe(0);
  });
});
