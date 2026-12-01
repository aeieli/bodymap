import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { outerSkinHit } from './skin-hit';

// A torso seen from behind: the back skin is two halves with a crack on the midline (x = 0), the front skin is whole.
function scene() {
  const quad = (name: string, x0: number, x1: number, z: number, facing: 1 | -1) => {
    const geometry = new THREE.PlaneGeometry(x1 - x0, 1);
    if (facing === -1) geometry.rotateY(Math.PI);
    geometry.translate((x0 + x1) / 2, 1, z);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    mesh.name = name;
    mesh.updateMatrixWorld();
    return mesh;
  };
  const skin = [
    quad('back_L', 0.001, 0.2, -0.1, -1),
    quad('back_R', -0.2, -0.001, -0.1, -1),
    quad('front', -0.2, 0.2, 0.1, 1),
  ];
  const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 20);
  camera.position.set(0, 1, -3);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld();
  const ndcPerPx = new THREE.Vector2(2 / 500, 2 / 500);
  return { skin, camera, ndcPerPx };
}

describe('outerSkinHit', () => {
  it('lands on the back skin when the pointer sits on the midline crack', () => {
    const { skin, camera, ndcPerPx } = scene();
    const hit = outerSkinHit(camera, skin, new THREE.Vector2(0, 0), ndcPerPx);
    expect(hit?.object.name).toMatch(/^back_/);
    expect(hit!.point.z).toBeLessThan(0);
  });

  it('keeps the direct hit when the pointer is on the back skin', () => {
    const { skin, camera, ndcPerPx } = scene();
    const hit = outerSkinHit(camera, skin, new THREE.Vector2(0.1, 0), ndcPerPx);
    expect(hit?.object.name).toMatch(/^back_/);
  });

  it('misses when the pointer is off the body', () => {
    const { skin, camera, ndcPerPx } = scene();
    expect(outerSkinHit(camera, skin, new THREE.Vector2(0.95, 0.95), ndcPerPx)).toBeNull();
  });
});
