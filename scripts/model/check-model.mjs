// Fails (exit 1) when a shipped model, its index, its region binding or its anchors disagree, or when a licensing or
// size rule is broken. Checks the male and the female model. Usage:
//   node scripts/model/check-model.mjs [--sex male|female] [--binding path] [--anchors path] [--index path]
// The path options replace that file for the model named by --sex (default male).
import { existsSync, readFileSync, statSync } from 'node:fs';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { deriveAnchors } from './derive_anchors.mjs';
import { deriveFemale, readFemaleInputs } from './derive_female.mjs';
import { dist, MODEL_SETS, readAllModels } from './glb.mjs';

const MAX_ANCHOR_TO_SKIN_M = 0.02;

const { values } = parseArgs({
  options: {
    sex: { type: 'string', default: 'male' },
    binding: { type: 'string' },
    anchors: { type: 'string' },
    index: { type: 'string' },
  },
});
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const exclusions = readJson(new URL('./exclusions.json', import.meta.url));
const ear = new RegExp(exclusions.earPattern, 'i');
const genital = new RegExp(exclusions.externalGenitalPattern, 'i');
const errors = [];
const summary = [];

for (const [sex, set] of Object.entries(MODEL_SETS)) {
  const own = sex === values.sex ? values : {};
  const paths = { binding: own.binding ?? set.binding, anchors: own.anchors ?? set.anchors, index: own.index ?? set.index };
  const fail = (message) => errors.push(sex === 'male' ? message : `${sex}: ${message}`);

  if (!existsSync(set.license)) fail(`${set.license} is missing`);
  for (const [file, path] of Object.entries(set.files)) {
    const bytes = statSync(path).size;
    if (bytes > set.budgets[file]) fail(`${path} is ${bytes} bytes, over its ${set.budgets[file]} byte budget`);
  }

  const nodes = await readAllModels(sex);
  for (const node of nodes) {
    if (ear.test(node.sourceName)) fail(`${node.file}.glb ships ear node ${node.name} (source name "${node.sourceName}")`);
    // The male model still ships its external genitalia while that question is open; the female model never does.
    if (sex === 'female' && genital.test(node.sourceName)) fail(`${node.file}.glb ships external genital node ${node.name}`);
  }

  const index = readJson(paths.index);
  const shipped = new Set(nodes.map((n) => n.name));
  const indexed = new Set(Object.keys(index));
  for (const name of shipped) if (!indexed.has(name)) fail(`model-index is stale: ${name} is in a GLB but not indexed`);
  for (const name of indexed) if (!shipped.has(name)) fail(`model-index is stale: ${name} is indexed but in no GLB`);

  const binding = readJson(paths.binding);
  let bindingResolves = true;
  for (const [id, { skin, deep, pick = [] }] of Object.entries(binding)) {
    for (const name of [...skin, ...deep, ...pick]) {
      if (!indexed.has(name)) {
        fail(`region-binding ${id}: ${name} is not in ${paths.index.split('/').pop()}`);
        bindingResolves = false;
      }
    }
    for (const name of [...skin, ...pick]) {
      if (index[name] && index[name].system !== 'skin') fail(`region-binding ${id}: ${name} is listed as skin but is ${index[name].system}`);
    }
  }

  const anchors = readJson(paths.anchors);
  const skin = nodes.filter((n) => n.system === 'skin');
  for (const [id, { anchor }] of Object.entries(anchors)) {
    let nearest = Infinity;
    for (const { positions } of skin) {
      for (let i = 0; i < positions.length; i += 3) {
        nearest = Math.min(nearest, dist(anchor, [positions[i], positions[i + 1], positions[i + 2]]));
      }
    }
    if (nearest > MAX_ANCHOR_TO_SKIN_M) fail(`anchor ${id} is ${(nearest * 100).toFixed(1)} cm from the nearest skin vertex`);
  }

  if (sex === 'male') {
    if (bindingResolves && !isDeepStrictEqual(deriveAnchors(skin, binding), anchors)) {
      fail(`${paths.anchors} is stale: rerun node scripts/model/derive_anchors.mjs`);
    }
  } else {
    const derived = deriveFemale(await readFemaleInputs());
    if (!isDeepStrictEqual(derived.binding, binding)) fail(`${paths.binding} is stale: rerun node scripts/model/derive_female.mjs`);
    if (!isDeepStrictEqual(derived.anchors, anchors)) fail(`${paths.anchors} is stale: rerun node scripts/model/derive_female.mjs`);
  }
  summary.push(`${sex} ${nodes.length} nodes, ${Object.keys(binding).length} regions bound, ${Object.keys(anchors).length} anchors on the skin`);
}

if (errors.length > 0) {
  console.error(`check:model failed\n${errors.map((e) => `- ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`check:model ok: ${summary.join('; ')}`);
