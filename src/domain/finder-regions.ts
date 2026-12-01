import { regionsFor } from './models';
import { SIDED } from './region-pick';
import { REGIONS } from './regions';
import type { Sex } from './sex';
import type { Region, RegionId } from './types';

// Words a person would use for a place on their own body, where regions.ts names it the way a textbook does.
const PLAIN_NAMES: Partial<Record<RegionId, string>> = {
  occiput: '后脑勺',
  'face-jaw': '脸颊和下巴',
  eye: '眼睛',
  ear: '耳朵',
  throat: '嗓子和喉咙',
  neck: '后脖子',
  'chest-center': '胸口正中',
  'arm-l-inner': '左胳膊内侧',
  'arm-r': '右胳膊',
  elbow: '胳膊肘',
  'wrist-hand-l': '左手和手腕',
  'wrist-hand-r': '右手和手腕',
  epigastrium: '上腹（心窝）',
  periumbilical: '肚脐周围',
  suprapubic: '小肚子正中',
  'upper-back': '上背（两肩胛之间）',
  'lower-back': '下背和后腰',
  buttock: '屁股',
  'thigh-back': '大腿后面',
  knee: '膝盖',
  calf: '小腿肚',
  'ankle-foot': '脚踝和脚',
  heel: '脚后跟',
  groin: '大腿根',
  'skin-dermatome': '一侧皮肤一条带',
};

export function regionName(id: RegionId): string {
  return PLAIN_NAMES[id] ?? REGIONS[id].zh;
}

// The finder's region list, grouped the way people scan their own body, top to bottom. Every region appears once.
export const REGION_GROUPS: readonly { zh: string; regions: readonly RegionId[] }[] = [
  { zh: '头和脖子', regions: ['head', 'forehead', 'temple', 'occiput', 'eye', 'ear', 'face-jaw', 'throat', 'neck'] },
  { zh: '胸口', regions: ['chest-center', 'chest-l', 'chest-r'] },
  { zh: '肚子', regions: ['epigastrium', 'ruq', 'luq', 'periumbilical', 'rlq', 'llq', 'suprapubic', 'groin'] },
  { zh: '背和腰', regions: ['upper-back', 'lower-back', 'flank-l', 'flank-r', 'buttock'] },
  { zh: '肩膀和手', regions: ['shoulder-l', 'shoulder-r', 'arm-l-inner', 'arm-r', 'elbow', 'wrist-hand-l', 'wrist-hand-r'] },
  { zh: '腿和脚', regions: ['thigh-back', 'knee', 'calf', 'ankle-foot', 'heel'] },
  { zh: '皮肤和全身', regions: ['skin-dermatome', 'whole-body'] },
];

/** Which side of the body the camera looks at: +x is the body's left, so 'left' looks at the body from +x. */
export type Facing = 'front' | 'back' | 'left' | 'right';

const FACING_HEADING: Readonly<Record<Facing, string>> = {
  front: '正面能看到的部位',
  back: '背面能看到的部位',
  left: '左侧能看到的部位',
  right: '右侧能看到的部位',
};

const OTHER_HEADING: Readonly<Record<Facing, string>> = {
  front: '在背面的部位',
  back: '在正面的部位',
  left: '其他部位',
  right: '其他部位',
};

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
  heading: string;
  /** REGION_GROUPS cut down to the regions this side shows, empty groups dropped. */
  groups: { zh: string; regions: RegionId[] }[];
  /** The rest, so every region stays one tap away; choosing one turns the body to it. */
  other: { heading: string; regions: RegionId[] };
}

/** The finder's chips for the side of the body the camera faces. */
export function regionsForView(facing: Facing, sex: Sex): RegionList {
  const regions = regionsFor(sex);
  const shows = (id: RegionId) => visibleFrom(regions[id], facing);
  return {
    heading: FACING_HEADING[facing],
    groups: REGION_GROUPS.map((g) => ({ zh: g.zh, regions: g.regions.filter(shows) })).filter((g) => g.regions.length > 0),
    other: { heading: OTHER_HEADING[facing], regions: REGION_GROUPS.flatMap((g) => g.regions.filter((id) => !shows(id))) },
  };
}

/** The view to turn to so a chosen region faces the camera, or null when it already does. */
export function viewToShow(region: Region, facing: Facing): 'front' | 'back' | null {
  if (visibleFrom(region, facing)) return null;
  return region.side === 'back' ? 'back' : 'front';
}
