import type { Facing } from '../../domain/finder-regions';
import type { Region, Vec3 } from '../../domain/types';

export type ViewName = 'front' | 'back' | 'side';

/** Camera azimuth around the y axis, as three's Spherical measures it: 0 looks from +z (the front), π/2 from +x. */
export const VIEW_AZIMUTH = { front: 0, left: Math.PI / 2, back: Math.PI, right: -Math.PI / 2 } as const;

const FACING_AZIMUTH: Readonly<Record<Facing, number>> = VIEW_AZIMUTH;
const QUARTER = Math.PI / 4;
// How far past the 45-degree line between two facings the camera must turn before the facing changes, so an orbit that
// hovers near the diagonal does not flip the finder's list back and forth.
export const FACING_HYSTERESIS = 0.17;

const angleBetween = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

/** The side of the body a camera at this azimuth looks at, keeping `previous` until the camera is clearly past it. */
export function facingFor(azimuth: number, previous: Facing): Facing {
  if (angleBetween(azimuth, FACING_AZIMUTH[previous]) <= QUARTER + FACING_HYSTERESIS) return previous;
  const facings = Object.keys(FACING_AZIMUTH) as Facing[];
  return facings.reduce((best, f) => (angleBetween(azimuth, FACING_AZIMUTH[f]) < angleBetween(azimuth, FACING_AZIMUTH[best]) ? f : best));
}

export const MIN_DISTANCE = 0.45;
export const MAX_DISTANCE = 3.4;
/** Polar angle from +y; a little above the horizon so the camera looks slightly down at the body. */
export const FRAME_POLAR = Math.PI / 2 - 0.12;
const MIN_HALF_HEIGHT = 0.16;
const MARGIN = 1.4;
const BODY_CENTRE: Vec3 = [0, 0.9, 0];
const BODY_TOP = 1.71;
const WHOLE_BODY_HALF_HEIGHT = 0.9;
const FRAME_OVERHANG = 0.03;

function clampBetween(value: number, low: number, high: number): number {
  return low > high ? (low + high) / 2 : Math.min(high, Math.max(low, value));
}

export interface Framing {
  view: ViewName;
  target: Vec3;
  distance: number;
  azimuth: number;
  polar: number;
}

// Which way a region faces, as a horizontal unit vector: its declared side when it has one, otherwise the direction of
// its anchor from the body's vertical axis. A 'both' region whose anchor sits within its own radius of the axis (the
// crown of the head, the whole body) faces nowhere in particular and returns zero.
function facing(region: Region): [x: number, z: number] {
  if (region.side === 'front') return [0, 1];
  if (region.side === 'back') return [0, -1];
  const [x, , z] = region.anchor;
  const length = Math.hypot(x, z);
  return length <= region.radius ? [0, 0] : [x / length, z / length];
}

function summedFacing(regions: readonly Region[]): [x: number, z: number] {
  return regions.reduce<[number, number]>(
    ([x, z], region) => {
      const [fx, fz] = facing(region);
      return [x + fx, z + fz];
    },
    [0, 0],
  );
}

const SIDE_BIAS = 1.2;

/**
 * The view that faces most of the regions: their summed facing, snapped to front, back or a side. A side view must win
 * clearly, because front and back views are the ones readers recognise, so a near-diagonal sum stays front or back.
 */
export function viewFor(regions: readonly Region[]): ViewName {
  const [x, z] = summedFacing(regions);
  if (Math.abs(x) < 1e-9 && Math.abs(z) < 1e-9) return 'front';
  if (Math.abs(x) > SIDE_BIAS * Math.abs(z)) return 'side';
  return z < 0 ? 'back' : 'front';
}

/** The side view looks at whichever flank the regions are on: the body's left (+x) unless they lean right. */
export function azimuthFor(view: ViewName, regions: readonly Region[]): number {
  if (view !== 'side') return VIEW_AZIMUTH[view];
  const [x] = summedFacing(regions);
  const meanX = regions.reduce((sum, region) => sum + region.anchor[0], 0);
  return (Math.abs(x) > 1e-9 ? x : meanX) < 0 ? VIEW_AZIMUTH.right : VIEW_AZIMUTH.left;
}

/**
 * Where to put the camera so every region's anchor and radius fits the frame. The target is the centre of the regions'
 * bounding box; the distance fits that box's height and its width across the view (x for front and back, z for side).
 */
export function frameRegions(
  regions: readonly Region[],
  aspect: number,
  fovDeg: number,
  view: ViewName = viewFor(regions),
): Framing {
  const tanHalf = Math.tan((fovDeg * Math.PI) / 360);
  const fit = (halfHeight: number, halfWidth: number) =>
    Math.min(MAX_DISTANCE, Math.max(MIN_DISTANCE, MARGIN * Math.max(halfHeight / tanHalf, halfWidth / (tanHalf * aspect))));
  const base = { view, azimuth: azimuthFor(view, regions), polar: FRAME_POLAR };
  if (regions.length === 0) {
    return { ...base, target: BODY_CENTRE, distance: fit(WHOLE_BODY_HALF_HEIGHT, 0.35) };
  }
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const { anchor, radius } of regions) {
    for (let axis = 0; axis < 3; axis++) {
      min[axis] = Math.min(min[axis]!, anchor[axis]! - radius);
      max[axis] = Math.max(max[axis]!, anchor[axis]! + radius);
    }
  }
  const top = Math.min(max[1]!, BODY_TOP);
  const halfHeight = Math.max(MIN_HALF_HEIGHT, (top - min[1]!) / 2);
  // Keep the frame on the body: a small region at the crown or the sole would otherwise leave half the frame empty.
  const centreY = clampBetween((top + min[1]!) / 2, halfHeight - FRAME_OVERHANG, BODY_TOP + FRAME_OVERHANG - halfHeight);
  const target: Vec3 = [(min[0]! + max[0]!) / 2, centreY, (min[2]! + max[2]!) / 2];
  const acrossAxis = view === 'side' ? 2 : 0;
  const halfWidth = (max[acrossAxis]! - min[acrossAxis]!) / 2;
  return { ...base, target, distance: fit(halfHeight, halfWidth) };
}
