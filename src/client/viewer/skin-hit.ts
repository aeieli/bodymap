import * as THREE from 'three';

// The male skin is many separate patches whose left and right halves do not quite meet on the midline, so a ray
// down the spine can slip between them and first strike the inside of the front skin. A hit whose surface faces away
// from the camera means exactly that, so the ray is nudged a few pixels until it lands on skin facing the camera.
export const SEAM_PROBE_PX: readonly (readonly [number, number])[] = [
  [0, 0], [3, 0], [-3, 0], [0, 3], [0, -3], [3, 3], [-3, -3], [3, -3], [-3, 3], [6, 0], [-6, 0],
];

const normal = new THREE.Vector3();

function facesCamera(hit: THREE.Intersection, direction: THREE.Vector3): boolean {
  if (!hit.face) return false;
  normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
  return normal.dot(direction) < 0;
}

/**
 * The nearest skin hit under a pointer that lies on the outside of the body. `ndc` is the pointer in normalized
 * device coordinates and `ndcPerPx` the size of one CSS pixel in those units.
 */
export function outerSkinHit(
  camera: THREE.Camera,
  skin: readonly THREE.Object3D[],
  ndc: THREE.Vector2,
  ndcPerPx: THREE.Vector2,
): THREE.Intersection | null {
  const raycaster = new THREE.Raycaster();
  const probe = new THREE.Vector2();
  for (const [dx, dy] of SEAM_PROBE_PX) {
    probe.set(ndc.x + dx * ndcPerPx.x, ndc.y - dy * ndcPerPx.y);
    raycaster.setFromCamera(probe, camera);
    const first = raycaster.intersectObjects(skin as THREE.Object3D[], false)[0];
    // Off the body at the pointer itself is a miss; only a ray that went through the body is worth nudging.
    if (!first) {
      if (dx === 0 && dy === 0) return null;
      continue;
    }
    if (facesCamera(first, raycaster.ray.direction)) return first;
  }
  return null;
}
