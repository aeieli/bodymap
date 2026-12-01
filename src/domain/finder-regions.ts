import { REGIONS } from './regions';
import type { RegionId } from './types';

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
  'lower-back': '后腰',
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
  { zh: '胸和背', regions: ['chest-center', 'chest-l', 'chest-r', 'upper-back', 'skin-dermatome'] },
  { zh: '肚子', regions: ['epigastrium', 'ruq', 'luq', 'periumbilical', 'rlq', 'llq', 'suprapubic', 'groin'] },
  { zh: '腰和屁股', regions: ['flank-l', 'flank-r', 'lower-back', 'buttock'] },
  { zh: '肩膀和手', regions: ['shoulder-l', 'shoulder-r', 'arm-l-inner', 'arm-r', 'elbow', 'wrist-hand-l', 'wrist-hand-r'] },
  { zh: '腿和脚', regions: ['thigh-back', 'knee', 'calf', 'ankle-foot', 'heel'] },
  { zh: '全身', regions: ['whole-body'] },
];
