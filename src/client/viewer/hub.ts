import * as THREE from 'three';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MODELS } from '../../domain/models';
import type { Sex } from '../../domain/sex';

export type System = 'skin' | 'skeleton' | 'organ' | 'nerve' | 'muscle';
export type Asset = 'core' | 'muscles';

/** A mesh as loaded: the geometry is uploaded once and shared by every viewer's own Mesh. */
export interface Part {
  name: string;
  system: System;
  geometry: THREE.BufferGeometry;
}

/** What the hub needs from a viewer to schedule it. */
export interface Surface {
  /** Fraction of the canvas inside the viewport, from IntersectionObserver. */
  readonly visibleRatio: number;
  /** True while the pointer is over the canvas or holding it. */
  readonly engaged: boolean;
  /** performance.now() of the last press, click or control change on this viewer; 0 if never used. */
  readonly usedAtMs: number;
  /** Canvas size in device pixels. */
  readonly pixelWidth: number;
  readonly pixelHeight: number;
  /** Advances the viewer by dt seconds; `animate` says whether its pain pattern may move. Returns whether to draw. */
  update(dt: number, animate: boolean): boolean;
  draw(renderer: THREE.WebGLRenderer): void;
}

const MAX_DT = 0.1;

/**
 * One WebGL context for every viewer on the page. Browsers cap live contexts, and each context would upload its own
 * copy of the 460k-triangle body, so viewers render through one offscreen renderer and copy the result onto their own
 * 2D canvas. Only the most visible viewer (or the one under the pointer) animates; the others redraw only when
 * something about them changes.
 */
class Hub {
  readonly renderer: THREE.WebGLRenderer;
  private readonly loader: GLTFLoader;
  private readonly draco: DRACOLoader;
  private readonly assets = new Map<string, Promise<Part[]>>();
  /** How many viewers show each body; a body nobody shows gives its GPU buffers back. */
  private readonly users: Record<Sex, number> = { male: 0, female: 0 };
  private readonly surfaces = new Set<Surface>();
  private lastMs: number | null = null;

  constructor() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(1);
    this.renderer.setScissorTest(true);
    this.renderer.autoClear = true;
    // three's DRACOLoader points at its decoder files with import.meta.url, so Vite ships them from node_modules on
    // our own origin; no decoder path or CDN needed.
    this.draco = new DRACOLoader();
    this.loader = new GLTFLoader().setDRACOLoader(this.draco);
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  load(asset: Asset, sex: Sex): Promise<Part[]> {
    const key = `${sex}:${asset}`;
    let parts = this.assets.get(key);
    if (!parts) {
      const url = MODELS[sex][asset];
      if (!url) return Promise.resolve([]);
      parts = this.loader.loadAsync(url).then((gltf) => {
        const found: Part[] = [];
        gltf.scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            found.push({ name: object.name, system: object.userData.system as System, geometry: object.geometry });
          }
        });
        return found;
      });
      this.assets.set(key, parts);
    }
    return parts;
  }

  /** Records that a viewer now shows this body. */
  acquire(sex: Sex): void {
    this.users[sex]++;
  }

  /**
   * Records that a viewer stopped showing this body. When no viewer shows it, its geometry leaves the GPU; the parsed
   * arrays stay cached, so switching back re-uploads them without another download or Draco decode.
   */
  release(sex: Sex): void {
    this.users[sex]--;
    if (this.users[sex] > 0) return;
    for (const asset of ['core', 'muscles'] as const) {
      void this.assets.get(`${sex}:${asset}`)?.then((list) => {
        if (this.users[sex] === 0) list.forEach((part) => part.geometry.dispose());
      });
    }
  }

  add(surface: Surface): void {
    this.surfaces.add(surface);
    this.start();
  }

  remove(surface: Surface): void {
    this.surfaces.delete(surface);
    if (this.surfaces.size === 0) disposeHub();
  }

  /** Wakes the loop after a change; it stops again by itself once nothing needs drawing for a moment. */
  start(): void {
    if (document.hidden) return;
    this.renderer.setAnimationLoop(this.tick);
  }

  /** Draws one surface now, outside the loop, so offline capture gets exactly the frame it asked for. */
  drawNow(surface: Surface): void {
    this.fit(surface);
    surface.draw(this.renderer);
  }

  dispose(): void {
    this.renderer.setAnimationLoop(null);
    document.removeEventListener('visibilitychange', this.onVisibility);
    for (const parts of this.assets.values()) {
      void parts.then((list) => list.forEach((part) => part.geometry.dispose()));
    }
    this.draco.dispose();
    this.renderer.dispose();
  }

  private readonly onVisibility = () => {
    if (document.hidden) {
      this.renderer.setAnimationLoop(null);
      this.lastMs = null;
    } else {
      this.start();
    }
  };

  private idleFrames = 0;

  private readonly tick = (nowMs: number) => {
    const dt = this.lastMs === null ? 0 : Math.min(MAX_DT, (nowMs - this.lastMs) / 1000);
    this.lastMs = nowMs;
    const visible = [...this.surfaces].filter((s) => s.visibleRatio > 0);
    const active = pickActive(visible);
    let drawn = 0;
    for (const surface of visible) {
      if (surface.update(dt, surface === active)) {
        this.fit(surface);
        surface.draw(this.renderer);
        drawn++;
      }
    }
    this.idleFrames = drawn === 0 ? this.idleFrames + 1 : 0;
    if (this.idleFrames > 30) {
      this.renderer.setAnimationLoop(null);
      this.lastMs = null;
    }
  };

  private fit(surface: Surface): void {
    const size = this.renderer.getSize(new THREE.Vector2());
    const width = Math.max(size.x, surface.pixelWidth);
    const height = Math.max(size.y, surface.pixelHeight);
    if (width !== size.x || height !== size.y) this.renderer.setSize(width, height, false);
  }
}

const MOSTLY_VISIBLE = 0.5;

/** The viewer under the pointer, else the mostly visible one used last, else the most visible one. */
function pickActive(visible: readonly Surface[]): Surface | null {
  const engaged = visible.find((s) => s.engaged);
  if (engaged) return engaged;
  const used = visible
    .filter((s) => s.usedAtMs > 0 && s.visibleRatio >= MOSTLY_VISIBLE)
    .reduce<Surface | null>((best, s) => (!best || s.usedAtMs > best.usedAtMs ? s : best), null);
  return used ?? visible.reduce<Surface | null>((best, s) => (!best || s.visibleRatio > best.visibleRatio ? s : best), null);
}

let hub: Hub | null = null;

export function getHub(): Hub {
  hub ??= new Hub();
  return hub;
}

function disposeHub(): void {
  hub?.dispose();
  hub = null;
}

let webgl: boolean | null = null;

/** Probes WebGL 2 once per page and releases the probe context, so twelve viewers do not open twelve contexts. */
export function webglAvailable(): boolean {
  if (webgl === null) {
    try {
      const context = document.createElement('canvas').getContext('webgl2');
      context?.getExtension('WEBGL_lose_context')?.loseContext();
      webgl = context !== null;
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

/** Renders `scene` into the top-left corner of the shared canvas and copies that corner onto `target`. */
export function drawInto(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  target: CanvasRenderingContext2D,
  width: number,
  height: number,
): void {
  const canvasHeight = renderer.domElement.height;
  renderer.setViewport(0, canvasHeight - height, width, height);
  renderer.setScissor(0, canvasHeight - height, width, height);
  renderer.render(scene, camera);
  target.drawImage(renderer.domElement, 0, 0, width, height, 0, 0, width, height);
}
