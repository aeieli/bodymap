import { NodeIO } from '@gltf-transform/core';
import { KHRDracoMeshCompression } from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';

/** Everything the pipeline writes or checks for one body. `src/domain/models.ts` is the site's view of the same table. */
export const MODEL_SETS = {
  male: {
    files: { 'body-core': 'public/models/body-core.glb', muscles: 'public/models/muscles.glb' },
    budgets: { 'body-core': 3_000_000, muscles: 4_000_000 },
    index: 'src/domain/model-index.json',
    binding: 'src/domain/region-binding.json',
    anchors: 'src/domain/region-anchors.json',
    license: 'public/models/LICENSE.txt',
  },
  female: {
    files: { 'body-core': 'public/models/female/body-core.glb', muscles: 'public/models/female/muscles.glb' },
    budgets: { 'body-core': 3_500_000, muscles: 4_000_000 },
    index: 'src/domain/model-index.female.json',
    binding: 'src/domain/region-binding.female.json',
    anchors: 'src/domain/region-anchors.female.json',
    license: 'public/models/female/LICENSE.txt',
  },
};

let io;
async function getIO() {
  io ??= new NodeIO()
    .registerExtensions([KHRDracoMeshCompression])
    .registerDependencies({ 'draco3d.decoder': await draco3d.createDecoderModule() });
  return io;
}

function transform(m, x, y, z) {
  return [
    m[0] * x + m[4] * y + m[8] * z + m[12],
    m[1] * x + m[5] * y + m[9] * z + m[13],
    m[2] * x + m[6] * y + m[10] * z + m[14],
  ];
}

/**
 * Reads every mesh node of a GLB into world space.
 * source is 'Z-Anatomy' or 'HRA'; sourceName is the Z-Anatomy name, or for an HRA part the HRA node names it was
 * merged from.
 * @returns {Promise<{name: string, system: string, source: string, sourceName: string, positions: Float32Array, indices: Uint32Array}[]>}
 */
export async function readMeshNodes(path) {
  const doc = await (await getIO()).read(path);
  const out = [];
  for (const node of doc.getRoot().listNodes()) {
    const mesh = node.getMesh();
    if (!mesh) continue;
    const m = node.getWorldMatrix();
    const positions = [];
    const indices = [];
    for (const prim of mesh.listPrimitives()) {
      const pos = prim.getAttribute('POSITION');
      const base = positions.length / 3;
      for (let i = 0; i < pos.getCount(); i++) {
        const [x, y, z] = pos.getElement(i, []);
        positions.push(...transform(m, x, y, z));
      }
      const idx = prim.getIndices();
      const count = idx ? idx.getCount() : pos.getCount();
      for (let i = 0; i < count; i++) indices.push(base + (idx ? idx.getScalar(i) : i));
    }
    const extras = node.getExtras();
    out.push({
      name: node.getName(),
      system: String(extras.system ?? ''),
      source: String(extras.source ?? 'Z-Anatomy'),
      sourceName: String(extras.za_name ?? extras.source_name ?? ''),
      positions: Float32Array.from(positions),
      indices: Uint32Array.from(indices),
    });
  }
  return out;
}

export async function readAllModels(sex = 'male') {
  const all = [];
  for (const [file, path] of Object.entries(MODEL_SETS[sex].files)) {
    for (const node of await readMeshNodes(path)) all.push({ ...node, file });
  }
  return all;
}

/** Calls fn(a, b, c, area) for each triangle, with a, b, c as [x, y, z]. */
export function forEachTriangle({ positions, indices }, fn) {
  const v = (i) => [positions[3 * i], positions[3 * i + 1], positions[3 * i + 2]];
  for (let t = 0; t < indices.length; t += 3) {
    const a = v(indices[t]);
    const b = v(indices[t + 1]);
    const c = v(indices[t + 2]);
    const n = cross(sub(b, a), sub(c, a));
    fn(a, b, c, 0.5 * Math.hypot(...n));
  }
}

export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// Adding 0 turns -0 into 0, which JSON cannot tell apart anyway.
export const round = (v, digits = 4) => Number(v.toFixed(digits)) + 0;
