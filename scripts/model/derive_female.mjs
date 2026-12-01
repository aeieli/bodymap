// Derives src/domain/region-anchors.female.json and src/domain/region-binding.female.json.
//
// Anchors: each male anchor is moved into the female body with the spline in scripts/model/female-warp.json (the same
// map that placed the Z-Anatomy parts), then snapped to the nearest point of the female skin and moved 5 mm out along
// that triangle's normal. The radius is that of a disc with the area of the region's male skin patch after the same
// map. `whole-body` follows the male rule on the female skin.
//
// Binding: the female skin is one mesh, so `skin` is empty; the viewer's glow works by distance from the anchor.
// `deep` is the male list, plus the female pelvic organs in FEMALE_DEEP. Every male deep node must exist in the
// female model, because the HRA parts that replace Z-Anatomy parts keep the Z-Anatomy node names.
import { readFileSync, writeFileSync } from 'node:fs';
import { centroidAndArea, deriveAnchors, nearestSurfacePoint } from './derive_anchors.mjs';
import { add, MODEL_SETS, readAllModels, readMeshNodes, round, scale } from './glb.mjs';

export const WARP = 'scripts/model/female-warp.json';
const OFFSET_M = 0.005;

// The female breast stands further forward than the male chest, so the nearest skin point to the warped male anchor
// lands on the breast's outer edge, towards the armpit. These regions take the front-most skin point within a few
// centimetres of the warped anchor, on its side of the body: the top of the breast.
const FRONT_MOST = new Set(['breast']);
const FRONT_MOST_REACH = { x: 0.06, y: 0.08 };

/** The skin vertex with the largest z within FRONT_MOST_REACH of p on p's side of the body. */
export function frontMostPoint(meshes, p) {
  let best = null;
  for (const { positions } of meshes) {
    for (let i = 0; i < positions.length; i += 3) {
      const [x, y, z] = [positions[i], positions[i + 1], positions[i + 2]];
      if (x * p[0] <= 0 || Math.abs(x - p[0]) > FRONT_MOST_REACH.x || Math.abs(y - p[1]) > FRONT_MOST_REACH.y) continue;
      if (!best || z > best[2]) best = [x, y, z];
    }
  }
  if (!best) throw new Error(`no skin near ${p}`);
  return nearestSurfacePoint(meshes, best);
}

const FEMALE_DEEP = {
  suprapubic: ['uterus'],
  llq: ['ovary_L', 'uterine_tube_L'],
  rlq: ['ovary_R', 'uterine_tube_R'],
};

/** The thin-plate spline f(p) = sum_i w_i |p - c_i| + [1, p] A, as written by export_female.py. */
export function warpPoint({ centres, weights, affine }, p) {
  const out = [affine[0][0], affine[0][1], affine[0][2]];
  for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) out[j] += p[k] * affine[k + 1][j];
  for (let i = 0; i < centres.length; i++) {
    const c = centres[i];
    const r = Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]);
    for (let j = 0; j < 3; j++) out[j] += r * weights[i][j];
  }
  return out;
}

function warpMesh(warp, { positions, indices }) {
  const moved = new Float32Array(positions.length);
  for (let i = 0; i < positions.length; i += 3) moved.set(warpPoint(warp, [positions[i], positions[i + 1], positions[i + 2]]), i);
  return { positions: moved, indices };
}

export function deriveFemale({ warp, maleAnchors, maleBinding, maleSkin, femaleSkin, femaleNodeNames }) {
  const maleByName = new Map(maleSkin.map((n) => [n.name, n]));
  const anchors = {};
  const binding = {};
  for (const [id, { skin, deep }] of Object.entries(maleBinding)) {
    for (const name of deep) {
      if (!femaleNodeNames.has(name)) throw new Error(`${id}: deep node ${name} is not in the female model`);
    }
    binding[id] = { skin: [], deep: [...deep, ...(FEMALE_DEEP[id] ?? [])] };
    if (skin.length === 0) {
      anchors[id] = deriveAnchors(femaleSkin, { [id]: { skin: [] } })[id];
      continue;
    }
    const warped = warpPoint(warp, maleAnchors[id].anchor);
    const { point, normal } = FRONT_MOST.has(id) ? frontMostPoint(femaleSkin, warped) : nearestSurfacePoint(femaleSkin, warped);
    const { area } = centroidAndArea(skin.map((name) => warpMesh(warp, maleByName.get(name))));
    anchors[id] = {
      anchor: add(point, scale(normal, OFFSET_M)).map((v) => round(v)),
      radius: round(Math.sqrt(area / Math.PI), 3),
    };
  }
  return { anchors, binding };
}

export async function readFemaleInputs() {
  const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
  const maleSkin = (await readMeshNodes(MODEL_SETS.male.files['body-core'])).filter((n) => n.system === 'skin');
  const female = await readAllModels('female');
  return {
    warp: readJson(WARP),
    maleAnchors: readJson(MODEL_SETS.male.anchors),
    maleBinding: readJson(MODEL_SETS.male.binding),
    maleSkin,
    femaleSkin: female.filter((n) => n.system === 'skin'),
    femaleNodeNames: new Set(female.map((n) => n.name)),
  };
}

export const formatAnchors = (anchors) =>
  `{\n${Object.entries(anchors).map(([id, a]) => `  ${JSON.stringify(id)}: ${JSON.stringify(a)}`).join(',\n')}\n}\n`;

export const formatBinding = (binding) =>
  `{\n${Object.entries(binding)
    .map(([id, { skin, deep }]) => `  ${JSON.stringify(id)}: {\n    "skin": ${JSON.stringify(skin)},\n    "deep": ${JSON.stringify(deep)}\n  }`)
    .join(',\n')}\n}\n`;

if (import.meta.url === `file://${process.argv[1]}`) {
  const { anchors, binding } = deriveFemale(await readFemaleInputs());
  writeFileSync(MODEL_SETS.female.anchors, formatAnchors(anchors));
  writeFileSync(MODEL_SETS.female.binding, formatBinding(binding));
  console.log(`${MODEL_SETS.female.anchors} and ${MODEL_SETS.female.binding}: ${Object.keys(anchors).length} regions`);
}
