import type { Region, RegionId, Side, Vec3 } from './types';
import anchors from './region-anchors.json';
import binding from './region-binding.json';

// Body space is the space of public/models/*.glb, in metres: y up, feet at y=0, top of the head at y=1.71 (the
// measured skin height of the Z-Anatomy model), +z is the front, +x is the body's left. scripts/model/derive_anchors.mjs
// writes the anchors and radii from the skin meshes named in region-binding.json. Single-sided regions without a
// side in their id sit on the body's left so a path (sciatica: buttock -> thigh-back -> calf -> foot) stays on one leg.
const ANCHORS: Readonly<Record<RegionId, { anchor: readonly number[]; radius: number }>> = anchors;
const BINDING: Readonly<Record<RegionId, { skin: readonly string[]; deep: readonly string[] }>> = binding;

function vec3(v: readonly number[], id: RegionId): Vec3 {
  const [x, y, z] = v;
  if (v.length !== 3 || x === undefined || y === undefined || z === undefined) throw new Error(`${id}: anchor is not a 3-vector`);
  return [x, y, z];
}

function region(id: RegionId, zh: string, en: string, side: Side): Region {
  const { anchor, radius } = ANCHORS[id];
  const { skin, deep } = BINDING[id];
  return { id, zh, en, anchor: vec3(anchor, id), radius, side, skin, deep };
}

export const REGIONS: Readonly<Record<RegionId, Region>> = {
  head: region('head', '头部', 'Head', 'both'),
  forehead: region('forehead', '前额', 'Forehead', 'front'),
  temple: region('temple', '太阳穴', 'Temple', 'both'),
  occiput: region('occiput', '后枕部', 'Occiput', 'back'),
  'face-jaw': region('face-jaw', '面颊与下颌', 'Face and jaw', 'front'),
  eye: region('eye', '眼部', 'Eye', 'front'),
  ear: region('ear', '耳部', 'Ear', 'both'),
  throat: region('throat', '咽喉', 'Throat', 'front'),
  neck: region('neck', '颈后', 'Back of neck', 'back'),
  'shoulder-l': region('shoulder-l', '左肩', 'Left shoulder', 'both'),
  'shoulder-r': region('shoulder-r', '右肩', 'Right shoulder', 'both'),
  'chest-center': region('chest-center', '胸骨后', 'Centre of chest', 'front'),
  'chest-l': region('chest-l', '左胸', 'Left chest', 'front'),
  'chest-r': region('chest-r', '右胸', 'Right chest', 'front'),
  'upper-back': region('upper-back', '上背部', 'Upper back', 'back'),
  'arm-l-inner': region('arm-l-inner', '左上臂内侧', 'Inner left arm', 'both'),
  'arm-r': region('arm-r', '右上臂', 'Right upper arm', 'both'),
  elbow: region('elbow', '肘部', 'Elbow', 'both'),
  'wrist-hand-l': region('wrist-hand-l', '左手腕与手', 'Left wrist and hand', 'both'),
  'wrist-hand-r': region('wrist-hand-r', '右手腕与手', 'Right wrist and hand', 'both'),
  epigastrium: region('epigastrium', '上腹部（心窝）', 'Epigastrium', 'front'),
  ruq: region('ruq', '右上腹', 'Right upper quadrant', 'front'),
  luq: region('luq', '左上腹', 'Left upper quadrant', 'front'),
  periumbilical: region('periumbilical', '脐周', 'Around the navel', 'front'),
  rlq: region('rlq', '右下腹', 'Right lower quadrant', 'front'),
  llq: region('llq', '左下腹', 'Left lower quadrant', 'front'),
  suprapubic: region('suprapubic', '下腹正中（耻骨上）', 'Suprapubic', 'front'),
  'flank-l': region('flank-l', '左侧腰', 'Left flank', 'both'),
  'flank-r': region('flank-r', '右侧腰', 'Right flank', 'both'),
  'lower-back': region('lower-back', '腰背部', 'Lower back', 'back'),
  buttock: region('buttock', '臀部', 'Buttock', 'back'),
  'thigh-back': region('thigh-back', '大腿后侧', 'Back of thigh', 'back'),
  knee: region('knee', '膝部', 'Knee', 'front'),
  calf: region('calf', '小腿后侧', 'Calf', 'back'),
  'ankle-foot': region('ankle-foot', '踝与足', 'Ankle and foot', 'both'),
  heel: region('heel', '足跟', 'Heel', 'back'),
  groin: region('groin', '腹股沟', 'Groin', 'front'),
  'skin-dermatome': region('skin-dermatome', '皮肤（皮节带）', 'Skin dermatome band', 'both'),
  'whole-body': region('whole-body', '全身', 'Whole body', 'both'),
};
