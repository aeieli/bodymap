// Writes src/domain/model-index.json from the shipped GLBs, so the index describes exactly what the browser loads.
import { writeFileSync } from 'node:fs';
import { add, forEachTriangle, readAllModels, round, scale } from './glb.mjs';

const index = {};
for (const node of await readAllModels()) {
  if (index[node.name]) throw new Error(`duplicate node name ${node.name}`);
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < node.positions.length; i++) {
    min[i % 3] = Math.min(min[i % 3], node.positions[i]);
    max[i % 3] = Math.max(max[i % 3], node.positions[i]);
  }
  let weighted = [0, 0, 0];
  let area = 0;
  forEachTriangle(node, (a, b, c, triArea) => {
    weighted = add(weighted, scale(add(add(a, b), c), triArea / 3));
    area += triArea;
  });
  const centroid = area > 0 ? scale(weighted, 1 / area) : scale(add(min, max), 0.5);
  index[node.name] = {
    system: node.system,
    zaName: node.zaName,
    centroid: centroid.map((v) => round(v)),
    bboxMin: min.map((v) => round(v)),
    bboxMax: max.map((v) => round(v)),
    triangles: node.indices.length / 3,
  };
}

const sorted = Object.fromEntries(Object.keys(index).sort().map((k) => [k, index[k]]));
writeFileSync('src/domain/model-index.json', JSON.stringify(sorted, null, 1) + '\n');
const bySystem = {};
for (const n of Object.values(sorted)) bySystem[n.system] = (bySystem[n.system] ?? 0) + n.triangles;
console.log(`model-index.json: ${Object.keys(sorted).length} nodes, triangles by system`, bySystem);
