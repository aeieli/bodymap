// Fails (exit 1) when the shipped model, its index, the region binding or the anchors disagree, or when a
// licensing or size rule is broken. Usage: node scripts/model/check-model.mjs [--binding path]
import { existsSync, readFileSync, statSync } from 'node:fs';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { deriveAnchors } from './derive_anchors.mjs';
import { dist, MODEL_FILES, readAllModels } from './glb.mjs';

const BUDGET_BYTES = { 'body-core': 3_000_000, muscles: 4_000_000 };
const MAX_ANCHOR_TO_SKIN_M = 0.02;
const LICENSE = 'public/models/LICENSE.txt';

const { values } = parseArgs({
  options: {
    binding: { type: 'string', default: 'src/domain/region-binding.json' },
    anchors: { type: 'string', default: 'src/domain/region-anchors.json' },
    index: { type: 'string', default: 'src/domain/model-index.json' },
  },
});
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const errors = [];

if (!existsSync(LICENSE)) errors.push(`${LICENSE} is missing`);
for (const [file, path] of Object.entries(MODEL_FILES)) {
  const bytes = statSync(path).size;
  if (bytes > BUDGET_BYTES[file]) errors.push(`${path} is ${bytes} bytes, over its ${BUDGET_BYTES[file]} byte budget`);
}

const nodes = await readAllModels();
const ear = new RegExp(readJson(new URL('./exclusions.json', import.meta.url)).earPattern, 'i');
for (const node of nodes) {
  if (ear.test(node.zaName)) errors.push(`${node.file}.glb ships ear node ${node.name} (za_name "${node.zaName}")`);
}

const index = readJson(values.index);
const shipped = new Set(nodes.map((n) => n.name));
const indexed = new Set(Object.keys(index));
for (const name of shipped) if (!indexed.has(name)) errors.push(`model-index is stale: ${name} is in a GLB but not indexed`);
for (const name of indexed) if (!shipped.has(name)) errors.push(`model-index is stale: ${name} is indexed but in no GLB`);

const binding = readJson(values.binding);
let bindingResolves = true;
for (const [id, { skin, deep }] of Object.entries(binding)) {
  for (const name of [...skin, ...deep]) {
    if (!indexed.has(name)) {
      errors.push(`region-binding ${id}: ${name} is not in model-index.json`);
      bindingResolves = false;
    }
  }
  for (const name of skin) {
    if (index[name] && index[name].system !== 'skin') errors.push(`region-binding ${id}: ${name} is listed as skin but is ${index[name].system}`);
  }
}

const anchors = readJson(values.anchors);
const skin = nodes.filter((n) => n.system === 'skin');
for (const [id, { anchor }] of Object.entries(anchors)) {
  let nearest = Infinity;
  for (const { positions } of skin) {
    for (let i = 0; i < positions.length; i += 3) {
      nearest = Math.min(nearest, dist(anchor, [positions[i], positions[i + 1], positions[i + 2]]));
    }
  }
  if (nearest > MAX_ANCHOR_TO_SKIN_M) errors.push(`anchor ${id} is ${(nearest * 100).toFixed(1)} cm from the nearest skin vertex`);
}
if (bindingResolves && !isDeepStrictEqual(deriveAnchors(skin, binding), anchors)) {
  errors.push(`${values.anchors} is stale: rerun node scripts/model/derive_anchors.mjs`);
}

if (errors.length > 0) {
  console.error(`check:model failed\n${errors.map((e) => `- ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`check:model ok: ${nodes.length} nodes, ${Object.keys(binding).length} regions bound, ${Object.keys(anchors).length} anchors on the skin`);
