import femaleAnchors from './region-anchors.female.json';
import maleAnchors from './region-anchors.json';
import femaleBinding from './region-binding.female.json';
import maleBinding from './region-binding.json';
import { REGIONS } from './regions';
import { REGION_IDS, type Region, type RegionId, type Vec3 } from './types';

export type ModelSex = 'male' | 'female';

export interface RegionPlacement {
  /** A point 5 mm outside this body's skin, in its body space (metres, y up, feet at 0, +z front, +x the body's left). */
  anchor: Vec3;
  radius: number;
}

export interface RegionBinding {
  /** Skin node names that make up the region. Empty for the female body, whose skin is one mesh. */
  skin: readonly string[];
  /** Organ, muscle, bone and nerve node names to show under the skin. */
  deep: readonly string[];
  /** Skin strips shared with other regions that pick this one when clicked (Region.pick). */
  pick: readonly string[];
}

export interface BodyModel {
  /** URL of the GLB with skin, skeleton, organs and nerves. */
  core: string;
  /** URL of the muscle GLB, or null when this body has no muscle layer. */
  muscles: string | null;
  anchors: Readonly<Record<RegionId, RegionPlacement>>;
  binding: Readonly<Record<RegionId, RegionBinding>>;
  /** URL of the license and attribution text that has to accompany the model files and renderings of them. */
  license: string;
}

type AnchorJson = Readonly<Record<string, { anchor: readonly number[]; radius: number }>>;
type BindingJson = Readonly<Record<string, { skin: readonly string[]; deep: readonly string[]; pick?: readonly string[] }>>;

function placements(json: AnchorJson, file: string): Record<RegionId, RegionPlacement> {
  const out = {} as Record<RegionId, RegionPlacement>;
  for (const id of REGION_IDS) {
    const entry = json[id];
    const [x, y, z] = entry?.anchor ?? [];
    if (!entry || entry.anchor.length !== 3 || x === undefined || y === undefined || z === undefined) {
      throw new Error(`${file}: ${id} has no 3-vector anchor`);
    }
    out[id] = { anchor: [x, y, z], radius: entry.radius };
  }
  return out;
}

function bindings(json: BindingJson, file: string): Record<RegionId, RegionBinding> {
  const out = {} as Record<RegionId, RegionBinding>;
  for (const id of REGION_IDS) {
    const entry = json[id];
    if (!entry) throw new Error(`${file}: ${id} is not bound`);
    out[id] = { skin: entry.skin, deep: entry.deep, pick: entry.pick ?? [] };
  }
  return out;
}

/** The two bodies the viewer can show. scripts/model/glb.mjs (MODEL_SETS) builds and checks the same files. */
export const MODELS: Readonly<Record<ModelSex, BodyModel>> = {
  male: {
    core: '/models/body-core.glb',
    muscles: '/models/muscles.glb',
    anchors: placements(maleAnchors, 'region-anchors.json'),
    binding: bindings(maleBinding, 'region-binding.json'),
    license: '/models/LICENSE.txt',
  },
  female: {
    core: '/models/female/body-core.glb',
    muscles: '/models/female/muscles.glb',
    anchors: placements(femaleAnchors, 'region-anchors.female.json'),
    binding: bindings(femaleBinding, 'region-binding.female.json'),
    license: '/models/female/LICENSE.txt',
  },
};

/** REGIONS with one body's anchors, radii and bound nodes; names and sides are shared by both bodies. */
export function regionsFor(sex: ModelSex): Readonly<Record<RegionId, Region>> {
  const { anchors, binding } = MODELS[sex];
  const out = {} as Record<RegionId, Region>;
  for (const id of REGION_IDS) out[id] = { ...REGIONS[id], ...anchors[id], ...binding[id] };
  return out;
}
