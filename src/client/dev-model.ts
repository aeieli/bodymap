import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { REGIONS } from '../domain/regions';
import { REGION_IDS, type Region, type RegionId } from '../domain/types';

type System = 'skin' | 'skeleton' | 'organ' | 'nerve' | 'muscle';

const MATERIALS: Record<System | 'skinHot', THREE.MeshStandardMaterial> = {
  skin: new THREE.MeshStandardMaterial({ color: 0xf2dccf, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  skinHot: new THREE.MeshStandardMaterial({ color: 0x3aa0e0, emissive: 0x1f7ab8, emissiveIntensity: 0.35, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }),
  skeleton: new THREE.MeshStandardMaterial({ color: 0xe8e2d4, transparent: true, opacity: 0.18, depthWrite: false }),
  organ: new THREE.MeshStandardMaterial({ color: 0xd0675a, roughness: 0.6 }),
  nerve: new THREE.MeshStandardMaterial({ color: 0xf2c230, emissive: 0x806000, emissiveIntensity: 0.4 }),
  muscle: new THREE.MeshStandardMaterial({ color: 0xc0453c, roughness: 0.7 }),
};

function setup(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff);
  scene.add(new THREE.HemisphereLight(0xdff0ff, 0xffffff, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(1, 2, 2);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 20);
  const controls = new OrbitControls(camera, canvas);
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();
  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene, camera);
  });
  return { scene, camera, controls };
}

function systemOf(object: THREE.Object3D): System {
  return object.userData.system as System;
}

export async function mountDevModel(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const select = root.querySelector('select')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const { scene, camera, controls } = setup(canvas);

  // three's DRACOLoader points at its decoder files with import.meta.url, so Vite ships them from node_modules
  // under /_astro/ on our own origin; no decoder path or CDN needed.
  const loader = new GLTFLoader().setDRACOLoader(new DRACOLoader());
  const meshes = new Map<string, THREE.Mesh>();
  const addModel = async (url: string) => {
    const gltf = await loader.loadAsync(url);
    gltf.scene.traverse((o) => {
      if (o instanceof THREE.Mesh) meshes.set(o.name, o);
    });
    scene.add(gltf.scene);
  };
  let musclesLoading: Promise<void> | null = null;
  const ensureMuscles = () => (musclesLoading ??= addModel('/models/muscles.glb'));

  await addModel('/models/body-core.glb');

  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.008, 16, 12), new THREE.MeshBasicMaterial({ color: 0xe0283c }));
  const reach = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xe0283c, wireframe: true, transparent: true, opacity: 0.25 }),
  );
  marker.renderOrder = reach.renderOrder = 10;
  scene.add(marker, reach);

  const show = async (region: Region) => {
    const needsMuscles = region.deep.some((name) => !meshes.has(name));
    if (needsMuscles) await ensureMuscles();
    const skin = new Set(region.skin);
    const deep = new Set(region.deep);
    for (const [name, mesh] of meshes) {
      const system = systemOf(mesh);
      if (system === 'skin') {
        mesh.material = skin.has(name) ? MATERIALS.skinHot : MATERIALS.skin;
        mesh.renderOrder = skin.has(name) ? 2 : 1;
        mesh.visible = true;
      } else {
        mesh.material = MATERIALS[system];
        mesh.visible = system === 'skeleton' || deep.has(name);
      }
    }
    const [x, y, z] = region.anchor;
    marker.position.set(x, y, z);
    reach.position.set(x, y, z);
    reach.scale.setScalar(region.radius);

    const outward = new THREE.Vector3(x, 0, z);
    if (outward.lengthSq() < 1e-6) outward.set(0, 0, 1);
    outward.normalize();
    const distance = Math.max(1, region.radius * 6);
    controls.target.set(x, y, z);
    camera.position.set(x + outward.x * distance, y + 0.1, z + outward.z * distance);

    const missing = [...region.skin, ...region.deep].filter((name) => !meshes.has(name));
    status.textContent =
      `${region.zh}（${region.id}）：皮肤 ${region.skin.length} 个，深部 ${region.deep.length} 个，` +
      `锚点 [${region.anchor.join(', ')}]，半径 ${region.radius} m，缺失节点 ${missing.length} 个` +
      (missing.length ? `：${missing.join('、')}` : '');
    root.dataset.ready = region.id;
  };

  for (const id of REGION_IDS) select.add(new Option(`${REGIONS[id].zh} · ${id}`, id));
  const initial = new URLSearchParams(location.search).get('region');
  select.value = initial && (REGION_IDS as readonly string[]).includes(initial) ? initial : 'rlq';
  select.addEventListener('change', () => {
    const id = select.value as RegionId;
    history.replaceState(null, '', `?region=${id}`);
    void show(REGIONS[id]);
  });
  await show(REGIONS[select.value as RegionId]);
}
