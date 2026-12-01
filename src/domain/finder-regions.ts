import { regionsFor } from './models';
import { SIDED } from './region-pick';
import type { Sex } from './sex';
import type { Region, RegionId } from './types';

// The finder's region list, grouped the way people scan their own body, top to bottom. Every region appears once.
export const REGION_GROUPS = [
  { id: 'head-neck', regions: ['head', 'forehead', 'temple', 'occiput', 'eye', 'ear', 'face-jaw', 'throat', 'neck'] },
  { id: 'chest', regions: ['chest-center', 'chest-l', 'chest-r', 'breast'] },
  { id: 'belly', regions: ['epigastrium', 'ruq', 'luq', 'periumbilical', 'rlq', 'llq', 'suprapubic', 'groin'] },
  { id: 'back-waist', regions: ['upper-back', 'scapula', 'mid-back', 'lower-back', 'flank-l', 'flank-r', 'sacrum', 'buttock'] },
  { id: 'shoulders-arms', regions: ['shoulder-l', 'shoulder-r', 'arm-l-inner', 'arm-r', 'elbow', 'forearm', 'wrist-hand-l', 'wrist-hand-r'] },
  { id: 'legs-feet', regions: ['hip', 'thigh-front', 'thigh-back', 'knee', 'knee-back', 'shin', 'calf', 'ankle-foot', 'heel'] },
  { id: 'skin-whole', regions: ['skin-dermatome', 'whole-body'] },
] as const satisfies readonly { id: string; regions: readonly RegionId[] }[];
export type RegionGroupId = (typeof REGION_GROUPS)[number]['id'];

/** Which side of the body the camera looks at: +x is the body's left, so 'left' looks at the body from +x. */
export type Facing = 'front' | 'back' | 'left' | 'right';

/**
 * Whether a region faces the camera. Front and back views show their own side and the two-sided regions. A side view
 * shows the two-sided regions except those named for the far side (the right shoulder from the left); regions without a
 * side in their name stand for either side, as in region-pick.ts.
 */
export function visibleFrom(region: Region, facing: Facing): boolean {
  if (facing === 'front') return region.side !== 'back';
  if (facing === 'back') return region.side !== 'front';
  if (region.side !== 'both') return false;
  if (!SIDED.has(region.id)) return true;
  return facing === 'left' ? region.anchor[0] > 0 : region.anchor[0] < 0;
}

export interface RegionList {
  facing: Facing;
  /** REGION_GROUPS cut down to the regions this side shows, empty groups dropped. */
  groups: { id: RegionGroupId; regions: RegionId[] }[];
  /** The rest, so every region stays one tap away; choosing one turns the body to it. */
  other: RegionId[];
}

/** The finder's chips for the side of the body the camera faces. */
export function regionsForView(facing: Facing, sex: Sex): RegionList {
  const regions = regionsFor(sex);
  const shows = (id: RegionId) => visibleFrom(regions[id], facing);
  return {
    facing,
    groups: REGION_GROUPS.map((g) => ({ id: g.id, regions: g.regions.filter(shows) })).filter((g) => g.regions.length > 0),
    other: REGION_GROUPS.flatMap((g) => g.regions.filter((id) => !shows(id))),
  };
}

/** The view to turn to so a chosen region faces the camera, or null when it already does. */
export function viewToShow(region: Region, facing: Facing): 'front' | 'back' | null {
  if (visibleFrom(region, facing)) return null;
  return region.side === 'back' ? 'back' : 'front';
}
