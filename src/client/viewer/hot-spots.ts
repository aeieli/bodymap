import type { HotSpot } from '../../domain/types';

export const MAX_SPOTS = 16;
export const HUE_INDEX: Readonly<Record<HotSpot['hue'], number>> = { ache: 0, sharp: 1, source: 2 };
export const SHAPE_INDEX: Readonly<Record<HotSpot['shape'], number>> = { glow: 0, ring: 1 };
const VISIBLE = 1 / 255;

/** The layout of the shader's spot uniforms: vec4(position, radius) and vec4(intensity, hue, shape, 0) per slot. */
export interface PackedSpots {
  count: number;
  posRadius: Float32Array;
  params: Float32Array;
}

export function createPackedSpots(): PackedSpots {
  return { count: 0, posRadius: new Float32Array(MAX_SPOTS * 4), params: new Float32Array(MAX_SPOTS * 4) };
}

/**
 * Writes the brightest MAX_SPOTS visible spots into `out`, brightest first, scaling each intensity by `gain`, and zeroes
 * the unused slots so a stale spot never lingers in the shader.
 */
export function packHotSpots(spots: readonly HotSpot[], out: PackedSpots, gain = 1): PackedSpots {
  const kept = spots
    .map((spot) => ({ spot, intensity: spot.intensity * gain }))
    .filter(({ intensity }) => intensity >= VISIBLE)
    .sort((a, b) => b.intensity - a.intensity)
    .slice(0, MAX_SPOTS);
  out.posRadius.fill(0);
  out.params.fill(0);
  kept.forEach(({ spot, intensity }, i) => {
    out.posRadius.set([...spot.position, spot.radius], i * 4);
    out.params.set([intensity, HUE_INDEX[spot.hue], SHAPE_INDEX[spot.shape], 0], i * 4);
  });
  out.count = kept.length;
  return out;
}

/** The largest intensity among spots of one hue, so a mesh can follow the spot that stands for it. */
export function peakIntensity(spots: readonly HotSpot[], hue: HotSpot['hue']): number {
  return spots.reduce((peak, spot) => (spot.hue === hue ? Math.max(peak, spot.intensity) : peak), 0);
}
