import type { Region, RegionId, Side, Vec3 } from './types';
import anchors from './region-anchors.json';
import binding from './region-binding.json';

// Body space is the space of public/models/*.glb, in metres: y up, feet at y=0, top of the head at y=1.71 (the
// measured skin height of the Z-Anatomy model), +z is the front, +x is the body's left. scripts/model/derive_anchors.mjs
// writes the anchors and radii from the skin meshes named in region-binding.json. Single-sided regions without a
// side in their id sit on the body's left so a path (sciatica: buttock -> thigh-back -> calf -> foot) stays on one leg.
const ANCHORS: Readonly<Record<RegionId, { anchor: readonly number[]; radius: number }>> = anchors;
const BINDING: Readonly<Record<RegionId, { skin: readonly string[]; deep: readonly string[]; pick?: readonly string[] }>> = binding;

function vec3(v: readonly number[], id: RegionId): Vec3 {
  const [x, y, z] = v;
  if (v.length !== 3 || x === undefined || y === undefined || z === undefined) throw new Error(`${id}: anchor is not a 3-vector`);
  return [x, y, z];
}

function region(id: RegionId, side: Side): Region {
  const { anchor, radius } = ANCHORS[id];
  const { skin, deep, pick = [] } = BINDING[id];
  return { id, anchor: vec3(anchor, id), radius, side, skin, deep, pick };
}

export const REGIONS: Readonly<Record<RegionId, Region>> = {
  head: region('head', 'both'),
  forehead: region('forehead', 'front'),
  temple: region('temple', 'both'),
  occiput: region('occiput', 'back'),
  'face-jaw': region('face-jaw', 'front'),
  eye: region('eye', 'front'),
  ear: region('ear', 'both'),
  throat: region('throat', 'front'),
  neck: region('neck', 'back'),
  'shoulder-l': region('shoulder-l', 'both'),
  'shoulder-r': region('shoulder-r', 'both'),
  'chest-center': region('chest-center', 'front'),
  'chest-l': region('chest-l', 'front'),
  'chest-r': region('chest-r', 'front'),
  breast: region('breast', 'front'),
  'upper-back': region('upper-back', 'back'),
  scapula: region('scapula', 'back'),
  'mid-back': region('mid-back', 'back'),
  'arm-l-inner': region('arm-l-inner', 'both'),
  'arm-r': region('arm-r', 'both'),
  elbow: region('elbow', 'both'),
  forearm: region('forearm', 'both'),
  'wrist-hand-l': region('wrist-hand-l', 'both'),
  'wrist-hand-r': region('wrist-hand-r', 'both'),
  epigastrium: region('epigastrium', 'front'),
  ruq: region('ruq', 'front'),
  luq: region('luq', 'front'),
  periumbilical: region('periumbilical', 'front'),
  rlq: region('rlq', 'front'),
  llq: region('llq', 'front'),
  suprapubic: region('suprapubic', 'front'),
  'flank-l': region('flank-l', 'both'),
  'flank-r': region('flank-r', 'both'),
  'lower-back': region('lower-back', 'back'),
  sacrum: region('sacrum', 'back'),
  buttock: region('buttock', 'back'),
  hip: region('hip', 'both'),
  'thigh-front': region('thigh-front', 'front'),
  'thigh-back': region('thigh-back', 'back'),
  knee: region('knee', 'front'),
  'knee-back': region('knee-back', 'back'),
  shin: region('shin', 'front'),
  calf: region('calf', 'back'),
  'ankle-foot': region('ankle-foot', 'both'),
  heel: region('heel', 'back'),
  groin: region('groin', 'front'),
  'skin-dermatome': region('skin-dermatome', 'both'),
  'whole-body': region('whole-body', 'both'),
};
