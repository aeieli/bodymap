import type { Region, Vec3 } from '../../domain/types';

export type ViewName = 'front' | 'back' | 'side';

/** Camera azimuth around the y axis, as three's Spherical measures it: 0 looks from +z (the front), π/2 from +x. */
export const VIEW_AZIMUTH: Readonly<Record<ViewName, number>> = { front: 0, side: Math.PI / 2, back: Math.PI };

export const MIN_DISTANCE = 0.45;
export const MAX_DISTANCE = 3.4;
/** Polar angle from +y; a little above the horizon so the camera looks slightly down at the body. */
export const FRAME_POLAR = Math.PI / 2 - 0.12;
const MIN_HALF_HEIGHT = 0.16;
const MARGIN = 1.25;
const BODY_CENTRE: Vec3 = [0, 0.9, 0];
const WHOLE_BODY_HALF_HEIGHT = 0.9;

export interface Framing {
  view: ViewName;
  target: Vec3;
  distance: number;
  azimuth: number;
  polar: number;
}

/** Back when most regions face back, otherwise front; regions marked 'both' do not vote. */
export function viewFor(regions: readonly Region[]): ViewName {
  const back = regions.filter((r) => r.side === 'back').length;
  const front = regions.filter((r) => r.side === 'front').length;
  return back > front ? 'back' : 'front';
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
  const base = { view, azimuth: VIEW_AZIMUTH[view], polar: FRAME_POLAR };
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
  const target: Vec3 = [(min[0]! + max[0]!) / 2, (min[1]! + max[1]!) / 2, (min[2]! + max[2]!) / 2];
  const acrossAxis = view === 'side' ? 2 : 0;
  const halfHeight = Math.max(MIN_HALF_HEIGHT, (max[1]! - min[1]!) / 2);
  const halfWidth = (max[acrossAxis]! - min[acrossAxis]!) / 2;
  return { ...base, target, distance: fit(halfHeight, halfWidth) };
}
