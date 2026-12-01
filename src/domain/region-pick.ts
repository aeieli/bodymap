import type { RegionMap } from './evaluate';
import { REGION_IDS, type RegionId, type Vec3 } from './types';

// Regions whose id or meaning names a side. Every other region with an off-midline anchor is modelled on the body's
// left only (regions.ts), so a click on the right temple or right knee is mirrored before it is matched.
export const SIDED: ReadonlySet<RegionId> = new Set<RegionId>([
  'shoulder-l', 'shoulder-r', 'chest-l', 'chest-r', 'arm-l-inner', 'arm-r', 'wrist-hand-l', 'wrist-hand-r',
  'ruq', 'luq', 'rlq', 'llq', 'flank-l', 'flank-r',
]);

/** Regions a click can choose: everything except the two that cover no single place. */
export const PICKABLE_REGIONS: readonly RegionId[] = REGION_IDS.filter((id) => id !== 'whole-body' && id !== 'skin-dermatome');

const MIN_SCALE = 0.06;
const MAX_REACH = 2.5;
const MIN_REACH = 0.12;
const FACE_SLACK = 0.02;

const distance = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const mirrorName = (name: string) => name.replace(/_([LR])$/, (_, side: string) => (side === 'L' ? '_R' : '_L'));

/**
 * The region under a point on the skin. The skin mesh that was hit decides when region-binding.json binds it to a
 * candidate region, as skin or as a shared `pick` strip (lumbar_region_L belongs to both the left flank and the lower
 * back, and the spine's midline strip to the upper, middle and lower back, so the nearer anchor of those wins); otherwise the nearest anchor wins if it is within reach of the point. Distances are scaled by each region's
 * radius, floored so a thin strip like the inner arm still wins clicks near it.
 */
export function regionAtPoint(
  point: Vec3,
  skinMesh: string | null,
  regions: RegionMap,
  candidates: readonly RegionId[],
): RegionId | null {
  const mirrored: Vec3 = [-point[0], point[1], point[2]];
  const measure = (id: RegionId) => {
    const { anchor, radius } = regions[id];
    const raw = SIDED.has(id) ? distance(point, anchor) : Math.min(distance(point, anchor), distance(mirrored, anchor));
    return { id, raw, scaled: raw / Math.max(radius, MIN_SCALE) };
  };
  const bound = skinMesh
    ? candidates.filter((id) => {
        const { skin, pick } = regions[id];
        const binds = (name: string) => skin.includes(name) || pick.includes(name);
        return binds(skinMesh) || (!SIDED.has(id) && binds(mirrorName(skinMesh)));
      })
    : [];
  // Unbound skin can only fall to a region on the same face of the body: a click on the front of the thigh is not the
  // back of the thigh just because that anchor is the nearest one.
  const facing = (id: RegionId) => {
    const side = regions[id].side;
    return side === 'both' || (side === 'front' ? point[2] >= -FACE_SLACK : point[2] <= FACE_SLACK);
  };
  const pool = (bound.length > 0 ? bound : candidates.filter(facing)).map(measure).sort((a, b) => a.scaled - b.scaled);
  const best = pool[0];
  if (!best) return null;
  if (bound.length > 0) return best.id;
  const { radius } = regions[best.id];
  return best.raw <= Math.max(radius * MAX_REACH, MIN_REACH) ? best.id : null;
}
