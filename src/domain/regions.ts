import type { Region, RegionId, Side, Vec3 } from './types';

// Placeholder anchors for an adult in normalized body space (metres): y up, feet at y=0,
// top of head at y=1.75, +z is the front, +x is the body's left. Stage 2 recalibrates
// them against the real model. Single-sided regions without a side in their id sit on
// one chosen side so a path (sciatica: buttock -> thigh-back -> calf -> foot) stays on one leg.
function region(id: RegionId, zh: string, en: string, anchor: Vec3, radius: number, side: Side): Region {
  return { id, zh, en, anchor, radius, side, meshes: [] };
}

export const REGIONS: Readonly<Record<RegionId, Region>> = {
  head: region('head', '头部', 'Head', [0, 1.69, 0], 0.09, 'both'),
  forehead: region('forehead', '前额', 'Forehead', [0, 1.63, 0.09], 0.05, 'front'),
  temple: region('temple', '太阳穴', 'Temple', [0.075, 1.6, 0.05], 0.035, 'both'),
  occiput: region('occiput', '后枕部', 'Occiput', [0, 1.6, -0.1], 0.05, 'back'),
  'face-jaw': region('face-jaw', '面颊与下颌', 'Face and jaw', [0.05, 1.53, 0.07], 0.04, 'front'),
  eye: region('eye', '眼部', 'Eye', [0.032, 1.6, 0.09], 0.025, 'front'),
  ear: region('ear', '耳部', 'Ear', [0.08, 1.58, 0], 0.03, 'both'),
  throat: region('throat', '咽喉', 'Throat', [0, 1.47, 0.06], 0.035, 'front'),
  neck: region('neck', '颈后', 'Back of neck', [0, 1.49, -0.06], 0.045, 'back'),
  'shoulder-l': region('shoulder-l', '左肩', 'Left shoulder', [0.19, 1.43, 0], 0.06, 'both'),
  'shoulder-r': region('shoulder-r', '右肩', 'Right shoulder', [-0.19, 1.43, 0], 0.06, 'both'),
  'chest-center': region('chest-center', '胸骨后', 'Centre of chest', [0, 1.3, 0.12], 0.07, 'front'),
  'chest-l': region('chest-l', '左胸', 'Left chest', [0.1, 1.31, 0.11], 0.06, 'front'),
  'chest-r': region('chest-r', '右胸', 'Right chest', [-0.1, 1.31, 0.11], 0.06, 'front'),
  'upper-back': region('upper-back', '上背部', 'Upper back', [0, 1.3, -0.12], 0.08, 'back'),
  'arm-l-inner': region('arm-l-inner', '左上臂内侧', 'Inner left arm', [0.215, 1.18, 0.02], 0.05, 'front'),
  'arm-r': region('arm-r', '右上臂', 'Right upper arm', [-0.22, 1.2, 0], 0.05, 'both'),
  elbow: region('elbow', '肘部', 'Elbow', [-0.24, 1.05, 0], 0.04, 'both'),
  'wrist-hand-l': region('wrist-hand-l', '左手腕与手', 'Left wrist and hand', [0.26, 0.82, 0.02], 0.05, 'both'),
  'wrist-hand-r': region('wrist-hand-r', '右手腕与手', 'Right wrist and hand', [-0.26, 0.82, 0.02], 0.05, 'both'),
  epigastrium: region('epigastrium', '上腹部（心窝）', 'Epigastrium', [0, 1.18, 0.12], 0.06, 'front'),
  ruq: region('ruq', '右上腹', 'Right upper quadrant', [-0.08, 1.12, 0.12], 0.06, 'front'),
  luq: region('luq', '左上腹', 'Left upper quadrant', [0.08, 1.12, 0.12], 0.06, 'front'),
  periumbilical: region('periumbilical', '脐周', 'Around the navel', [0, 1.05, 0.13], 0.05, 'front'),
  rlq: region('rlq', '右下腹', 'Right lower quadrant', [-0.08, 0.97, 0.12], 0.06, 'front'),
  llq: region('llq', '左下腹', 'Left lower quadrant', [0.08, 0.97, 0.12], 0.06, 'front'),
  suprapubic: region('suprapubic', '下腹正中（耻骨上）', 'Suprapubic', [0, 0.91, 0.11], 0.05, 'front'),
  'flank-l': region('flank-l', '左侧腰', 'Left flank', [0.13, 1.08, -0.04], 0.06, 'both'),
  'flank-r': region('flank-r', '右侧腰', 'Right flank', [-0.13, 1.08, -0.04], 0.06, 'both'),
  'lower-back': region('lower-back', '腰背部', 'Lower back', [0, 1.0, -0.12], 0.08, 'back'),
  buttock: region('buttock', '臀部', 'Buttock', [0.09, 0.86, -0.12], 0.07, 'back'),
  'thigh-back': region('thigh-back', '大腿后侧', 'Back of thigh', [0.09, 0.66, -0.08], 0.06, 'back'),
  knee: region('knee', '膝部', 'Knee', [0.09, 0.5, 0.05], 0.05, 'both'),
  calf: region('calf', '小腿后侧', 'Calf', [0.09, 0.3, -0.06], 0.05, 'back'),
  'ankle-foot': region('ankle-foot', '踝与足', 'Ankle and foot', [0.09, 0.06, 0.05], 0.05, 'both'),
  heel: region('heel', '足跟', 'Heel', [0.09, 0.03, -0.05], 0.035, 'back'),
  groin: region('groin', '腹股沟', 'Groin', [0.09, 0.87, 0.1], 0.045, 'front'),
  'skin-dermatome': region('skin-dermatome', '皮肤（皮节带）', 'Skin dermatome band', [0.13, 1.22, 0.06], 0.08, 'both'),
  'whole-body': region('whole-body', '全身', 'Whole body', [0, 1.0, 0], 0.6, 'both'),
};
