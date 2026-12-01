// Derives src/domain/region-anchors.json from the skin meshes in body-core.glb and src/domain/region-binding.json.
// anchor: the skin point nearest to the area-weighted centroid of the region's skin meshes, moved 5 mm out along
// that triangle's normal. radius: the radius of a disc with the same area as those meshes.
import { readFileSync, writeFileSync } from 'node:fs';
import { add, cross, dist, dot, forEachTriangle, MODEL_SETS, readMeshNodes, round, scale, sub } from './glb.mjs';

const OFFSET_M = 0.005;

// Ericson, Real-Time Collision Detection, 5.1.5.
function closestOnTriangle(p, a, b, c) {
  const ab = sub(b, a);
  const ac = sub(c, a);
  const ap = sub(p, a);
  const d1 = dot(ab, ap);
  const d2 = dot(ac, ap);
  if (d1 <= 0 && d2 <= 0) return a;
  const bp = sub(p, b);
  const d3 = dot(ab, bp);
  const d4 = dot(ac, bp);
  if (d3 >= 0 && d4 <= d3) return b;
  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) return add(a, scale(ab, d1 / (d1 - d3)));
  const cp = sub(p, c);
  const d5 = dot(ab, cp);
  const d6 = dot(ac, cp);
  if (d6 >= 0 && d5 <= d6) return c;
  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) return add(a, scale(ac, d2 / (d2 - d6)));
  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
    return add(b, scale(sub(c, b), (d4 - d3) / (d4 - d3 + (d5 - d6))));
  }
  const denom = 1 / (va + vb + vc);
  return add(a, add(scale(ab, vb * denom), scale(ac, vc * denom)));
}

export function centroidAndArea(meshes) {
  let weighted = [0, 0, 0];
  let area = 0;
  for (const mesh of meshes) {
    forEachTriangle(mesh, (a, b, c, triArea) => {
      weighted = add(weighted, scale(add(add(a, b), c), triArea / 3));
      area += triArea;
    });
  }
  return { centroid: scale(weighted, 1 / area), area };
}

export function nearestSurfacePoint(meshes, target) {
  let best = { d: Infinity, point: target, normal: [0, 0, 1] };
  for (const mesh of meshes) {
    forEachTriangle(mesh, (a, b, c, triArea) => {
      if (triArea === 0) return;
      const q = closestOnTriangle(target, a, b, c);
      const d = dist(q, target);
      if (d < best.d) {
        const n = cross(sub(b, a), sub(c, a));
        best = { d, point: q, normal: scale(n, 1 / Math.hypot(...n)) };
      }
    });
  }
  return best;
}

export function deriveAnchors(skinNodes, binding) {
  const byName = new Map(skinNodes.map((n) => [n.name, n]));
  const anchors = {};
  for (const [id, { skin }] of Object.entries(binding)) {
    if (skin.length === 0) {
      if (id !== 'whole-body') throw new Error(`${id} has no skin meshes`);
      // The whole body has no patch of its own: anchor on the front skin straight ahead of the body's centre of
      // skin area, with a radius of half the body's height.
      const all = [...byName.values()];
      const { centroid } = centroidAndArea(all);
      const { point, normal } = nearestSurfacePoint(all, add(centroid, [0, 0, 1]));
      let top = -Infinity;
      for (const { positions } of all) for (let i = 1; i < positions.length; i += 3) top = Math.max(top, positions[i]);
      anchors[id] = { anchor: add(point, scale(normal, OFFSET_M)), radius: top / 2 };
      continue;
    }
    const meshes = skin.map((name) => {
      const mesh = byName.get(name);
      if (!mesh) throw new Error(`${id}: skin mesh ${name} is not in body-core.glb`);
      return mesh;
    });
    const { centroid, area } = centroidAndArea(meshes);
    const { point, normal } = nearestSurfacePoint(meshes, centroid);
    anchors[id] = { anchor: add(point, scale(normal, OFFSET_M)), radius: Math.sqrt(area / Math.PI) };
  }
  return Object.fromEntries(
    Object.entries(anchors).map(([id, { anchor, radius }]) => [id, { anchor: anchor.map((v) => round(v)), radius: round(radius, 3) }]),
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const binding = JSON.parse(readFileSync('src/domain/region-binding.json', 'utf8'));
  const skin = (await readMeshNodes(MODEL_SETS.male.files['body-core'])).filter((n) => n.system === 'skin');
  const anchors = deriveAnchors(skin, binding);
  const body = Object.entries(anchors).map(([id, a]) => `  ${JSON.stringify(id)}: ${JSON.stringify(a)}`);
  writeFileSync('src/domain/region-anchors.json', `{\n${body.join(',\n')}\n}\n`);
  console.log(`region-anchors.json: ${body.length} regions`);
}
