import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { evaluate, REBOUND_DECAY_SEC, type RegionMap } from '../../domain/evaluate';
import { regionsFor } from '../../domain/models';
import { PICKABLE_REGIONS, regionAtPoint } from '../../domain/region-pick';
import { outerSkinHit } from './skin-hit';
import type { Sex } from '../../domain/sex';
import type { HotSpot, Pattern, PointerInput, Region, RegionId, Vec3 } from '../../domain/types';
import type { Facing } from '../../domain/finder-regions';
import { facingFor, frameRegions, MAX_DISTANCE, MIN_DISTANCE, type Framing, type ViewName } from './framing';
import { addGlow, createGlowUniforms, setGlowHues, writeSpots, type GlowUniforms } from './glow-shader';
import { createPackedSpots, packHotSpots, peakIntensity } from './hot-spots';
import { drawInto, getHub, type Part, type Surface, type System } from './hub';
import { DEFAULT_LAYERS, LAYER_OF, type Layers } from './layers';
import { organTint, THEMES, type Theme, type ThemeColors } from './palette';
import { patternRegions } from '../../domain/pattern-regions';
import { playbackTime, pressRegion, stillSpots } from './playback';
import { nearestAngle, noOvershoot, stepSpring, type Spring } from './spring';
import { DURATION, SPRING } from '../motion';

export type { ViewName } from './framing';
export { webglAvailable } from './hub';
export { DEFAULT_LAYERS, type Layers } from './layers';
export type { Theme } from './palette';

export interface BodyViewerOptions {
  pattern?: Pattern | null;
  /** Regions to frame when there is no pattern, or extra regions to frame with it. */
  focus?: readonly RegionId[];
  layers?: Partial<Layers>;
  /** Fixed starting view; by default the view follows the focused regions' sides. */
  view?: ViewName;
  /** 'auto' follows the OS setting, but only on pages whose color-scheme allows dark. */
  theme?: Theme | 'auto';
  /** The body to show first; setSex() switches it later. */
  sex?: Sex;
  /** Called when the press state changes, from the pointer or from press()/release(). */
  onPressChange?: (pressed: boolean) => void;
  /** Makes a click on the skin choose a region; called with null when the click lands on no region. */
  onPick?: (region: RegionId | null) => void;
  /** Called as the pointer moves over the body, with the region under it and the pointer's client position. */
  onHover?: (region: RegionId | null, clientX: number, clientY: number) => void;
  /** Called when the side of the body facing the camera changes: from the view buttons, an orbit, or a reframe. */
  onFacingChange?: (facing: Facing) => void;
  /** Called when a body or layer someone asked for starts or stops downloading, or fails to, so the page can say so. */
  onLoadStateChange?: (state: LoadState) => void;
}

/** Whether something the reader asked for (the other body, the muscles layer) is still on its way. */
export type LoadState = 'idle' | 'loading' | 'failed';

/** A region lit steadily, independent of the pain pattern: the finder's chosen region, a hovered one. */
export interface Highlight {
  region: RegionId;
  level: number;
}

/** One frame of a scripted playback: the viewer clock, the press input, and how far the press marker is pushed in (0-1). */
export interface ScriptedFrame {
  t: number;
  input: PointerInput;
  press: number;
}

const FOV = 30;
export const PRESS_RESPONSE = SPRING.press;
// After a drag the body keeps turning at the finger's speed and loses about two thirds of it every SPIN_DECAY_SEC, so a
// fast flick carries on for about 60 degrees at most (SPIN_MAX radians per second times the decay time).
const SPIN_DECAY_SEC = 0.18;
const SPIN_MAX = 6;
const SPIN_SAMPLE_MS = 100;
const FLOOR_CLEARANCE = 0.03;
const MAX_DPR = 2;
const HIT_SLACK = 1.25;
const MIN_HIT_RADIUS = 0.05;
const REBOUND_ACTIVE_SEC = 2 * REBOUND_DECAY_SEC;
// A pointer that moves less than this between down and up, and lifts within CLICK_MS, clicked instead of orbiting.
const CLICK_SLOP_PX = 6;
const CLICK_MS = 600;
const LIGHT_EPSILON = 1e-3;
const PULSE_SEC = 0.7;
const REGIONS_OF: Readonly<Record<Sex, RegionMap>> = { male: regionsFor('male'), female: regionsFor('female') };

interface CameraSprings {
  x: Spring;
  y: Spring;
  z: Spring;
  azimuth: Spring;
  polar: Spring;
  distance: Spring;
}

interface Materials {
  skin: THREE.MeshStandardMaterial;
  skeleton: THREE.MeshStandardMaterial;
  nerve: THREE.MeshStandardMaterial;
  muscle: THREE.MeshStandardMaterial;
  muscleContext: THREE.MeshStandardMaterial;
  source: THREE.MeshStandardMaterial;
  /** Organ materials by tint, opaque for the organs layer and see-through for organs shown only as context. */
  organs: Map<string, THREE.MeshStandardMaterial>;
}

const RENDER_ORDER: Readonly<Record<System | 'source', number>> = {
  organ: 0,
  nerve: 0,
  muscle: 0,
  skeleton: 1,
  skin: 3,
  source: 10,
};

const spring = (value: number): Spring => ({ value, velocity: 0 });

function outward(anchor: Vec3): THREE.Vector3 {
  const v = new THREE.Vector3(anchor[0], 0, anchor[2]);
  return v.lengthSq() < 1e-8 ? new THREE.Vector3(0, 0, 1) : v.normalize();
}

/**
 * The 3D pain viewer. It draws the body, frames regions, and paints whatever HotSpot[] `evaluate` returns for the
 * current pattern; it holds no knowledge of what any pattern kind means beyond which regions it names and whether a
 * press drives it.
 */
export class BodyViewer implements Surface {
  visibleRatio = 0;
  engaged = false;
  usedAtMs = 0;
  pixelWidth = 1;
  pixelHeight = 1;

  private canvas: HTMLCanvasElement | null = null;
  private context: CanvasRenderingContext2D | null = null;
  private regions: RegionMap = REGIONS_OF.male;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(FOV, 1, 0.02, 20);
  private controls: OrbitControls | null = null;
  private readonly meshes = new Map<string, THREE.Mesh>();
  private materials: Materials | null = null;
  private uniforms: GlowUniforms | null = null;
  private readonly packed = createPackedSpots();
  private readonly floor = new THREE.Mesh(new THREE.CircleGeometry(4, 64), new THREE.MeshBasicMaterial({ toneMapped: false }));
  private readonly shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.6),
    new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }),
  );
  private readonly hemisphere = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.9);
  private readonly pressMarker = new THREE.Group();
  private readonly pressRing = new THREE.Mesh(
    new THREE.RingGeometry(0.011, 0.0145, 48),
    new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
  );
  private readonly pressDent = new THREE.Mesh(
    new THREE.CircleGeometry(0.011, 48),
    new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
  );

  private theme: Theme = 'light';
  private themeOption: Theme | 'auto' = 'auto';
  private colors: ThemeColors = THEMES.light;
  private pattern: Pattern | null = null;
  private stills: HotSpot[] = [];
  private extraFocus: RegionId[] = [];
  private fixedView: ViewName | null = null;
  private layers: Layers = { ...DEFAULT_LAYERS };
  private input: PointerInput = { pressing: null, releasedAtSec: null };
  private pressPointer: number | null = null;
  private readonly pressAmount = spring(0);
  private clock = 0;
  private spots: HotSpot[] = [];
  private dirty = true;
  private wasAnimating = false;
  private reducedMotion = false;
  private framing: Framing | null = null;
  private springs: CameraSprings | null = null;
  private transitioning = false;
  private userMoved = false;
  private musclesLoaded: Promise<void> | null = null;
  private mounted = false;
  private disposed = false;
  private onPressChange: (pressed: boolean) => void = () => {};
  private onPick: ((region: RegionId | null) => void) | null = null;
  private onHover: ((region: RegionId | null, clientX: number, clientY: number) => void) | null = null;
  private onFacingChange: (facing: Facing) => void = () => {};
  private facingNow: Facing = 'front';
  /** A one-off swell on a region, to confirm a pick: when it started on the performance clock. */
  private pulseAt: { region: RegionId; startMs: number } | null = null;
  /** Each lit region's light, easing toward its goal so a pick, a hover or a clear fades instead of switching. */
  private readonly lights = new Map<RegionId, { level: Spring; goal: number }>();
  private highlightSpots: HotSpot[] = [];
  /** A steady pattern's level, gliding to the new level when only the level or the breathing rate changed. */
  private readonly steadyLevel = spring(0);
  /** How far a newly chosen pattern's light has come up; it fades in rather than switching on. */
  private readonly patternLight = spring(1);
  /** Camera angles during a drag, for the release velocity; the spin that carries on after the finger lifts. */
  private dragSamples: { ms: number; theta: number; phi: number }[] | null = null;
  private spin: { theta: number; phi: number } | null = null;
  private musclesShown = false;
  private loadFailed = false;
  private reportedLoad: LoadState = 'idle';
  private onLoadStateChange: (state: LoadState) => void = () => {};
  private userPaused = false;
  private pointerDown: { x: number; y: number; ms: number } | null = null;
  private hoverFrame = 0;
  /** The body asked for; the one in the scene is shownSex, which lags behind while the new body loads. */
  private modelSex: Sex = 'male';
  private shownSex: Sex | null = null;
  /** The previous frame, drawn over the new one with falling opacity after a sex switch or a layer change. */
  private fade: { frame: HTMLCanvasElement; startMs: number; ms: number } | null = null;
  private readonly cleanups: (() => void)[] = [];

  /** Resolves once body-core.glb is in and the first frame is drawn. Throws if WebGL is unavailable. */
  async mount(canvas: HTMLCanvasElement, options: BodyViewerOptions = {}): Promise<void> {
    const hub = getHub();
    this.canvas = canvas;
    this.context = canvas.getContext('2d', { alpha: false });
    this.modelSex = options.sex ?? 'male';
    this.regions = REGIONS_OF[this.modelSex];
    this.themeOption = options.theme ?? 'auto';
    this.fixedView = options.view ?? null;
    this.layers = { ...DEFAULT_LAYERS, ...options.layers };
    this.extraFocus = [...(options.focus ?? [])];
    this.pattern = options.pattern ?? null;
    if (options.onPressChange) this.onPressChange = options.onPressChange;
    this.onPick = options.onPick ?? null;
    this.onHover = options.onHover ?? null;
    if (options.onFacingChange) this.onFacingChange = options.onFacingChange;
    if (options.onLoadStateChange) this.onLoadStateChange = options.onLoadStateChange;

    this.buildScene();
    this.listen(canvas);
    this.controls = this.createControls(canvas);
    this.applyTheme();
    this.patternChanged();
    this.resize();

    // setSex() before the first body is in only records the choice; load whichever body is wanted once loading ends.
    let sex: Sex;
    let parts: readonly Part[];
    do {
      sex = this.modelSex;
      parts = await hub.load('core', sex);
      if (this.disposed) return;
    } while (sex !== this.modelSex);
    if (this.regions !== REGIONS_OF[sex]) this.useRegionsOf(sex);
    hub.acquire(sex);
    this.shownSex = sex;
    this.addParts(parts);
    this.applyVisibility();
    this.ensureMuscles();
    hub.add(this);
    this.mounted = true;
    this.markDirty();
  }

  setPattern(pattern: Pattern | null): void {
    this.usedAtMs = performance.now();
    if (this.retune(pattern)) return;
    this.pattern = pattern;
    if (!this.reducedMotion && this.visibleRatio > 0) Object.assign(this.patternLight, spring(0));
    this.fixedView = null;
    this.patternChanged();
    this.applyVisibility();
    this.ensureMuscles();
    this.markDirty();
  }

  /** Frames these regions (with the pattern's own) and shows their deep structures. */
  focus(regionIds: readonly RegionId[]): void {
    this.usedAtMs = performance.now();
    this.extraFocus = [...regionIds];
    this.fixedView = null;
    this.reframe(true);
    this.applyVisibility();
    this.ensureMuscles();
    this.markDirty();
  }

  setLayers(layers: Partial<Layers>): void {
    this.usedAtMs = performance.now();
    this.layers = { ...this.layers, ...layers };
    // Parts that appear or vanish crossfade from the last frame instead of popping; muscles still on their way fade
    // in when they arrive.
    if (!(this.layers.muscles && !this.musclesShown)) this.startFade(DURATION.base);
    this.applyVisibility();
    this.ensureMuscles();
    this.reportLoad();
    this.markDirty();
  }

  /** Lights these regions steadily on top of the pain pattern; an empty list clears them. Each light fades in or out. */
  setHighlight(highlights: readonly Highlight[]): void {
    const goals = new Map(highlights.map(({ region, level }) => [region, level]));
    for (const [region, light] of this.lights) light.goal = goals.get(region) ?? 0;
    for (const [region, goal] of goals) if (!this.lights.has(region)) this.lights.set(region, { level: spring(0), goal });
    // A viewer off screen has no frames to fade in; it shows the new light when it comes back.
    if (this.visibleRatio === 0 || this.reducedMotion) this.settleLights();
    this.highlightSpots = this.evaluateHighlights();
    this.markDirty();
  }

  private settleLights(): void {
    for (const [region, light] of this.lights) {
      if (light.goal === 0) this.lights.delete(region);
      else Object.assign(light.level, spring(light.goal));
    }
  }

  /** Moves every light one step toward its goal; true while any is still moving. */
  private stepLights(dt: number): boolean {
    let moving = false;
    for (const [region, light] of this.lights) {
      const { level, goal } = light;
      if (Math.abs(level.value - goal) < LIGHT_EPSILON && Math.abs(level.velocity) < LIGHT_EPSILON) {
        if (goal === 0) this.lights.delete(region);
        else Object.assign(level, spring(goal));
        continue;
      }
      stepSpring(level, goal, dt, SPRING.light);
      moving = true;
    }
    if (moving || this.highlightSpots.length !== this.lights.size) this.highlightSpots = this.evaluateHighlights();
    return moving;
  }

  /**
   * A steady glow on the same region with a new level or breathing rate keeps its place in the breath and glides to the
   * new level, so dragging the pain level slider brightens the light instead of restarting it.
   */
  private retune(next: Pattern | null): boolean {
    const now = this.pattern;
    if (!now || !next || now.kind !== 'steady' || next.kind !== 'steady' || now.region !== next.region) return false;
    const phase = (this.clock / now.breatheSec) % 1;
    this.clock = phase * next.breatheSec;
    this.pattern = next;
    this.stills = stillSpots(next, this.regions);
    if (this.reducedMotion) Object.assign(this.steadyLevel, spring(next.level));
    this.markDirty();
    return true;
  }

  /** Tells the page when the body or layer the reader last asked for is still downloading, has arrived, or failed. */
  private reportLoad(): void {
    const waiting = (this.mounted && this.modelSex !== this.shownSex) || (this.layers.muscles && !this.musclesShown);
    const state: LoadState = this.loadFailed ? 'failed' : waiting ? 'loading' : 'idle';
    if (state === this.reportedLoad) return;
    this.reportedLoad = state;
    this.onLoadStateChange(state);
  }

  /**
   * Shows this sex's body, keeping the pattern, the view side and the layers. The old body stays on screen until the
   * new one is loaded, then fades out over it. Resolves once the new body is in the scene or a newer choice replaced it.
   */
  async setSex(sex: Sex): Promise<void> {
    if (sex === this.modelSex) return;
    this.modelSex = sex;
    if (!this.mounted) return;
    const hub = getHub();
    this.reportLoad();
    let parts: readonly Part[];
    try {
      parts = await hub.load('core', sex);
    } catch (error) {
      if (this.modelSex === sex) {
        this.loadFailed = true;
        this.reportLoad();
      }
      throw error;
    }
    // A newer choice, or the same body already shown after a quick back-and-forth, supersedes this load.
    if (this.disposed || this.modelSex !== sex || this.shownSex === sex) return;
    this.startFade(DURATION.slow);
    if (this.shownSex) hub.release(this.shownSex);
    hub.acquire(sex);
    this.shownSex = sex;
    for (const mesh of this.meshes.values()) this.scene.remove(mesh);
    this.meshes.clear();
    this.musclesLoaded = null;
    this.musclesShown = false;
    this.useRegionsOf(sex);
    this.addParts(parts);
    this.applyVisibility();
    this.ensureMuscles();
    this.reportLoad();
    this.markDirty();
  }

  /** Moves the pattern, highlights, press marker and framing onto this body's anchors, keeping the view side. */
  private useRegionsOf(sex: Sex): void {
    this.regions = REGIONS_OF[sex];
    this.highlightSpots = this.evaluateHighlights();
    const view = this.fixedView ?? this.framing?.view;
    this.stills = this.pattern ? stillSpots(this.pattern, this.regions) : [];
    const id = this.pattern ? pressRegion(this.pattern) : null;
    if (id) this.placePress(new THREE.Vector3(...this.regions[id].anchor), outward(this.regions[id].anchor));
    this.reframe(this.mounted, view);
  }

  private evaluateHighlights(): HotSpot[] {
    return [...this.lights].flatMap(([region, { level }]) =>
      level.value < LIGHT_EPSILON
        ? []
        : evaluate({ kind: 'steady', region, level: level.value, breatheSec: 1 }, this.regions, 0, { pressing: null, releasedAtSec: null }),
    );
  }

  /** Keeps the frame on screen now and fades it out over the frames that follow. A crossfade is not movement, so it stays with less motion. */
  private startFade(ms: number): void {
    if (!this.canvas || !this.mounted || this.visibleRatio === 0) return;
    const frame = this.fade?.frame ?? document.createElement('canvas');
    frame.width = this.canvas.width;
    frame.height = this.canvas.height;
    frame.getContext('2d')!.drawImage(this.canvas, 0, 0);
    this.fade = { frame, startMs: performance.now(), ms };
  }

  /** Swells a region's light once (none with reduced motion); pair it with setHighlight to leave the region lit. */
  pulse(region: RegionId): void {
    if (this.reducedMotion) return;
    this.pulseAt = { region, startMs: performance.now() };
    this.markDirty();
  }

  /** The side of the body facing the camera, or the side a camera move is heading to. */
  get facing(): Facing {
    return this.facingNow;
  }

  /** Holds the pain pattern on its still frame, as reduced motion does, until unpaused. */
  setPaused(paused: boolean): void {
    this.usedAtMs = performance.now();
    this.userPaused = paused;
    this.markDirty();
  }

  get paused(): boolean {
    return this.userPaused;
  }

  getLayers(): Readonly<Layers> {
    return this.layers;
  }

  setView(view: ViewName): void {
    this.usedAtMs = performance.now();
    this.fixedView = view;
    this.reframe(true);
    this.markDirty();
  }

  /** The press for keyboard and button users: presses the pattern's region at its anchor. */
  press(): void {
    this.usedAtMs = performance.now();
    const id = this.pattern ? pressRegion(this.pattern) : null;
    if (!id) return;
    const { anchor } = this.regions[id];
    this.startPress(id, new THREE.Vector3(...anchor), outward(anchor));
  }

  release(): void {
    this.usedAtMs = performance.now();
    if (this.input.pressing === null) return;
    this.input = { pressing: null, releasedAtSec: this.clock };
    this.pressPointer = null;
    this.onPressChange(false);
    this.markDirty();
  }

  /** The side the camera was last framed from. */
  get view(): ViewName {
    return this.framing?.view ?? 'front';
  }

  /** Whether the current pattern answers a press (tender, rebound), so the page offers the press button. */
  get pressable(): boolean {
    return this.pattern !== null && pressRegion(this.pattern) !== null;
  }

  get pressed(): boolean {
    return this.input.pressing !== null;
  }

  /** The hot spots drawn in the latest frame. */
  get currentSpots(): readonly HotSpot[] {
    return this.spots;
  }

  /**
   * For offline capture (scripts/clips): frames exactly these regions from `view` at once, `zoom` times closer than the
   * live framing, and keeps that camera through later resizes.
   */
  frameNow(regionIds: readonly RegionId[], view?: ViewName, zoom = 1): void {
    const framing = frameRegions(regionIds.map((id) => this.regions[id]), this.camera.aspect, FOV, view);
    this.framing = { ...framing, distance: framing.distance / zoom };
    const { target, azimuth, polar, distance } = this.framing;
    this.springs = {
      x: spring(target[0]),
      y: spring(target[1]),
      z: spring(target[2]),
      azimuth: spring(azimuth),
      polar: spring(polar),
      distance: spring(distance),
    };
    this.transitioning = false;
    this.userMoved = true;
    this.applyCamera();
  }

  /**
   * For offline capture: draws the frame at viewer time `frame.t` with this press input and press depth, right now,
   * ignoring the wall clock and the hub's choice of which viewer animates.
   */
  renderAt(frame: ScriptedFrame): void {
    // A capture shows the finished state, never a light still fading.
    this.settleLights();
    this.highlightSpots = this.evaluateHighlights();
    Object.assign(this.patternLight, spring(1));
    if (this.pattern?.kind === 'steady') Object.assign(this.steadyLevel, spring(this.pattern.level));
    this.clock = frame.t;
    this.input = frame.input;
    Object.assign(this.pressAmount, spring(frame.press));
    this.paint(true);
    getHub().drawNow(this);
  }

  /** Resolves once every mesh this viewer shows is loaded, including muscles.glb when its regions need it. */
  loaded(): Promise<void> {
    return this.musclesLoaded ?? Promise.resolve();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.shownSex) getHub().release(this.shownSex);
    if (this.mounted) getHub().remove(this);
    for (const cleanup of this.cleanups) cleanup();
    this.controls?.dispose();
    const materials = this.materials;
    if (materials) {
      for (const material of [materials.skin, materials.skeleton, materials.nerve, materials.muscle, materials.muscleContext, materials.source]) {
        material.dispose();
      }
      for (const material of materials.organs.values()) material.dispose();
    }
    for (const mesh of [this.floor, this.shadow, this.pressRing, this.pressDent]) {
      mesh.geometry.dispose();
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.map?.dispose();
      material.dispose();
    }
    this.scene.clear();
    this.meshes.clear();
  }

  update(dt: number, active: boolean): boolean {
    const animating = active && this.moves();
    if (animating) this.clock += dt;
    let changed = this.dirty || animating || animating !== this.wasAnimating;
    this.wasAnimating = animating;

    if (this.transitioning && this.springs && this.framing) {
      this.stepCamera(dt);
      changed = true;
    }
    if (this.spin) {
      this.coast(dt);
      changed = true;
    }
    if (this.controls?.update()) changed = true;
    if (this.dragSamples) this.sampleDrag();
    if (this.stepLights(dt)) changed = true;
    if (this.patternLight.value < 1) {
      stepSpring(this.patternLight, 1, dt, SPRING.light);
      if (1 - this.patternLight.value < LIGHT_EPSILON) Object.assign(this.patternLight, spring(1));
      changed = true;
    }
    if (this.pattern?.kind === 'steady' && this.steadyLevel.value !== this.pattern.level) {
      stepSpring(this.steadyLevel, this.pattern.level, dt, SPRING.light);
      if (Math.abs(this.steadyLevel.value - this.pattern.level) < LIGHT_EPSILON) Object.assign(this.steadyLevel, spring(this.pattern.level));
      changed = true;
    }
    if (this.fade || this.pulseAt) changed = true;
    this.trackFacing();
    if (this.camera.position.y < FLOOR_CLEARANCE) {
      this.camera.position.y = FLOOR_CLEARANCE;
      this.camera.lookAt(this.controls!.target);
    }
    const pressGoal = this.input.pressing === null ? 0 : 1;
    if (Math.abs(this.pressAmount.value - pressGoal) > 1e-3 || Math.abs(this.pressAmount.velocity) > 1e-3) {
      if (this.reducedMotion) Object.assign(this.pressAmount, spring(pressGoal));
      else stepSpring(this.pressAmount, pressGoal, dt, SPRING.press);
      changed = true;
    }
    if (!changed) return false;

    this.dirty = false;
    this.paint(animating);
    return true;
  }

  draw(renderer: THREE.WebGLRenderer): void {
    const context = this.context;
    if (!context) return;
    drawInto(renderer, this.scene, this.camera, context, this.pixelWidth, this.pixelHeight);
    if (!this.fade) return;
    const left = 1 - (performance.now() - this.fade.startMs) / this.fade.ms;
    if (left <= 0) {
      this.fade = null;
      return;
    }
    context.globalAlpha = left * left;
    context.drawImage(this.fade.frame, 0, 0, this.pixelWidth, this.pixelHeight);
    context.globalAlpha = 1;
  }

  private trackFacing(): void {
    // A programmatic move reports where it is going, so a turn from front to back does not pass through a side.
    const azimuth = this.transitioning && this.framing ? this.framing.azimuth : this.currentCamera().spherical.theta;
    const facing = facingFor(azimuth, this.facingNow);
    if (facing === this.facingNow) return;
    this.facingNow = facing;
    this.onFacingChange(facing);
  }

  /** Whether the pattern changes on its own right now; a still or idle press pattern needs no frames. */
  private moves(): boolean {
    const pattern = this.pattern;
    if (!pattern || this.reducedMotion || this.userPaused) return false;
    if (pattern.kind === 'tender') return false;
    if (pattern.kind === 'rebound') {
      const released = this.input.releasedAtSec;
      return released !== null && this.clock - released < REBOUND_ACTIVE_SEC;
    }
    return true;
  }

  private paint(animating: boolean): void {
    const pattern = this.pattern;
    let gain = 1;
    if (!pattern) {
      this.spots = [];
    } else if (pressRegion(pattern)) {
      // Reduced motion holds the moment of release, the peak, instead of playing the decay.
      const t = this.reducedMotion ? (this.input.releasedAtSec ?? this.clock) : this.clock;
      this.spots = evaluate(pattern, this.regions, t, this.input);
    } else if (animating) {
      const playback = playbackTime(pattern, this.clock);
      gain = playback.gain;
      const shown = pattern.kind === 'steady' ? { ...pattern, level: this.steadyLevel.value } : pattern;
      this.spots = evaluate(shown, this.regions, playback.t, this.input);
    } else {
      this.spots = this.stills;
    }
    const light = this.patternLight.value;
    if (light < 1) this.spots = this.spots.map((spot) => ({ ...spot, intensity: spot.intensity * light }));
    if (this.highlightSpots.length > 0) this.spots = [...this.spots, ...this.highlightSpots];
    const pulse = this.pulseSpot();
    if (pulse) this.spots = [...this.spots, pulse];
    if (this.uniforms) writeSpots(this.uniforms, packHotSpots(this.spots, this.packed, gain));
    this.paintSource(peakIntensity(this.spots, 'source') * gain);
    this.paintPress();
  }

  private pulseSpot(): HotSpot | null {
    if (!this.pulseAt) return null;
    const u = (performance.now() - this.pulseAt.startMs) / 1000 / PULSE_SEC;
    if (u >= 1) {
      this.pulseAt = null;
      return null;
    }
    const region = this.regions[this.pulseAt.region];
    const swell = Math.sin(Math.PI * u);
    const [spot] = evaluate({ kind: 'steady', region: region.id, level: 1, breatheSec: 1 }, this.regions, 0, this.input);
    return spot ? { ...spot, radius: region.radius * (1 + 0.6 * swell), intensity: swell, hue: 'sharp' } : null;
  }

  private paintSource(pulse: number): void {
    const materials = this.materials;
    const name = this.pattern?.kind === 'referred' ? this.pattern.sourceMesh : null;
    if (!materials || !name) return;
    const hue = new THREE.Color(this.colors.hues.source.base);
    materials.source.color.set(organTint(name)).lerp(hue, 0.25 + 0.65 * pulse);
    materials.source.emissive.copy(hue).multiplyScalar(0.45 * pulse);
  }

  private paintPress(): void {
    const p = this.pressAmount.value;
    this.pressRing.scale.setScalar(1 - 0.22 * p);
    (this.pressRing.material as THREE.MeshBasicMaterial).opacity = 0.45 + 0.45 * p;
    (this.pressDent.material as THREE.MeshBasicMaterial).opacity = 0.22 * p;
  }

  private patternChanged(): void {
    if (this.pattern?.kind === 'steady') Object.assign(this.steadyLevel, spring(this.pattern.level));
    this.input = { pressing: null, releasedAtSec: null };
    this.pressPointer = null;
    this.clock = 0;
    this.stills = this.pattern ? stillSpots(this.pattern, this.regions) : [];
    const id = this.pattern ? pressRegion(this.pattern) : null;
    this.pressMarker.visible = id !== null;
    if (id) this.placePress(new THREE.Vector3(...this.regions[id].anchor), outward(this.regions[id].anchor));
    this.reframe(this.framing !== null);
  }

  private focusRegions(): Region[] {
    const ids = new Set([...(this.pattern ? patternRegions(this.pattern) : []), ...this.extraFocus]);
    return [...ids].map((id) => this.regions[id]);
  }

  private reframe(animate: boolean, view: ViewName | undefined = this.fixedView ?? undefined): void {
    this.framing = frameRegions(this.focusRegions(), this.camera.aspect, FOV, view);
    this.userMoved = false;
    const current = this.currentCamera();
    const { target, azimuth, polar, distance } = this.framing;
    if (!animate || this.reducedMotion || !this.springs) {
      this.springs = {
        x: spring(target[0]),
        y: spring(target[1]),
        z: spring(target[2]),
        azimuth: spring(azimuth),
        polar: spring(polar),
        distance: spring(distance),
      };
      this.applyCamera();
      this.transitioning = false;
      return;
    }
    // Start from where the camera is now, keeping any velocity, so a reframe mid-flight or after an orbit never jumps. A
    // spin left over from a drag carries into the turn, but never so fast that the turn overshoots its view.
    const springs = this.springs;
    if (!this.transitioning) {
      springs.x = spring(current.target.x);
      springs.y = spring(current.target.y);
      springs.z = spring(current.target.z);
      springs.azimuth = spring(current.spherical.theta);
      springs.polar = spring(current.spherical.phi);
      springs.distance = spring(current.spherical.radius);
    }
    this.framing = { ...this.framing, azimuth: nearestAngle(springs.azimuth.value, azimuth) };
    if (this.spin) {
      springs.azimuth.velocity = noOvershoot(this.spin.theta, springs.azimuth.value - this.framing.azimuth, SPRING.camera);
      springs.polar.velocity = noOvershoot(this.spin.phi, springs.polar.value - polar, SPRING.camera);
      this.spin = null;
    }
    this.transitioning = true;
    this.wake();
  }

  private currentCamera(): { target: THREE.Vector3; spherical: THREE.Spherical } {
    const target = this.controls?.target.clone() ?? new THREE.Vector3();
    const spherical = new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(target));
    return { target, spherical };
  }

  private stepCamera(dt: number): void {
    const springs = this.springs!;
    const { target, azimuth, polar, distance } = this.framing!;
    for (const [s, goal] of [
      [springs.x, target[0]],
      [springs.y, target[1]],
      [springs.z, target[2]],
      [springs.azimuth, azimuth],
      [springs.polar, polar],
      [springs.distance, distance],
    ] as const) {
      stepSpring(s, goal, dt, SPRING.camera);
    }
    this.applyCamera();
    const settled =
      Math.abs(springs.azimuth.value - azimuth) < 1e-4 &&
      Math.abs(springs.polar.value - polar) < 1e-4 &&
      Math.abs(springs.distance.value - distance) < 1e-4 &&
      Math.abs(springs.y.value - target[1]) < 1e-4 &&
      Math.abs(springs.azimuth.velocity) + Math.abs(springs.polar.velocity) + Math.abs(springs.distance.velocity) < 1e-3;
    if (settled) this.transitioning = false;
  }

  private applyCamera(): void {
    const s = this.springs!;
    const target = new THREE.Vector3(s.x.value, s.y.value, s.z.value);
    this.camera.position.setFromSpherical(new THREE.Spherical(s.distance.value, s.polar.value, s.azimuth.value)).add(target);
    this.camera.lookAt(target);
    this.controls?.target.copy(target);
  }

  private createControls(canvas: HTMLCanvasElement): OrbitControls {
    const controls = new OrbitControls(this.camera, canvas);
    // No damping: the body turns exactly as far as the finger moves, and coast() carries the release speed on.
    controls.enableDamping = false;
    controls.enablePan = false;
    // The page scrolls under the wheel; ctrl+wheel and trackpad pinch zoom instead (the wheel listener in listen()).
    controls.enableZoom = false;
    controls.rotateSpeed = 0.8;
    controls.minDistance = MIN_DISTANCE * 0.8;
    controls.maxDistance = MAX_DISTANCE;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI / 2 + 0.2;
    controls.addEventListener('start', () => {
      this.transitioning = false;
      this.userMoved = true;
      this.spin = null;
      // A crossfade still running would hold the old pose over the body the finger is turning.
      this.fade = null;
      this.dragSamples = [];
      this.sampleDrag();
    });
    // Without damping the controls move the camera inside their own pointer handler, so the frame has to be redrawn here.
    controls.addEventListener('change', () => this.markDirty());
    controls.addEventListener('end', () => {
      this.sampleDrag();
      this.spin = this.reducedMotion ? null : this.releaseVelocity();
      this.dragSamples = null;
      this.wake();
    });
    return controls;
  }

  private sampleDrag(): void {
    const samples = this.dragSamples;
    if (!samples) return;
    const { spherical } = this.currentCamera();
    const ms = performance.now();
    // Unwrapped against the last sample, so a turn across the back of the body (where the angle wraps) stays one way.
    const theta = samples.length ? nearestAngle(samples.at(-1)!.theta, spherical.theta) : spherical.theta;
    samples.push({ ms, theta, phi: spherical.phi });
    while (samples.length > 2 && ms - samples[0]!.ms > SPIN_SAMPLE_MS) samples.shift();
  }

  /** The camera's angular speed over the drag's last moments, in radians per second; none if the finger had stopped. */
  private releaseVelocity(): { theta: number; phi: number } | null {
    const samples = this.dragSamples ?? [];
    const first = samples[0];
    const last = samples.at(-1);
    if (!first || !last || last.ms - first.ms < 8 || performance.now() - last.ms > SPIN_SAMPLE_MS / 2) return null;
    const seconds = (last.ms - first.ms) / 1000;
    const clamp = (v: number) => Math.max(-SPIN_MAX, Math.min(SPIN_MAX, v));
    const velocity = { theta: clamp((last.theta - first.theta) / seconds), phi: clamp((last.phi - first.phi) / seconds) };
    return Math.hypot(velocity.theta, velocity.phi) < 0.3 ? null : velocity;
  }

  /** One frame of the spin after a drag: turn by the current speed, then slow down. */
  private coast(dt: number): void {
    const spin = this.spin!;
    this.controls!.rotateLeft(-spin.theta * dt);
    this.controls!.rotateUp(-spin.phi * dt);
    const decay = Math.exp(-dt / SPIN_DECAY_SEC);
    spin.theta *= decay;
    spin.phi *= decay;
    if (Math.hypot(spin.theta, spin.phi) < 0.05) this.spin = null;
  }

  private buildScene(): void {
    const uniforms = createGlowUniforms(THEMES.light.hues);
    this.uniforms = uniforms;
    const standard = (parameters: THREE.MeshStandardMaterialParameters) =>
      new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0, ...parameters });
    const materials: Materials = {
      skin: standard({ transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.45 }),
      skeleton: standard({ transparent: true, depthWrite: false }),
      nerve: standard({ roughness: 0.5 }),
      muscle: standard({}),
      muscleContext: standard({ transparent: true, depthWrite: false, opacity: 0.28 }),
      // Marked transparent only so it draws after the see-through skin, ribs and lungs instead of under them; it stays
      // fully opaque and depth-tested. Both faces are drawn because the heart chambers are open shells.
      source: standard({ roughness: 0.5, transparent: true, opacity: 1, depthWrite: true, side: THREE.DoubleSide }),
      organs: new Map(),
    };
    addGlow(materials.skin, uniforms, { rim: 0.55 });
    addGlow(materials.nerve, uniforms, { rim: 0 });
    this.materials = materials;

    this.floor.rotation.x = -Math.PI / 2;
    this.floor.renderOrder = -2;
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.001;
    this.shadow.renderOrder = -1;

    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(0.7, 1.2, 0.6);
    key.target.position.set(0, 0, -1);
    const rim = new THREE.DirectionalLight(0xffffff, 0.5);
    rim.position.set(-0.8, 0.6, -0.4);
    rim.target.position.set(0, 0, -1);
    this.camera.add(key, key.target, rim, rim.target);

    this.pressRing.renderOrder = 5;
    this.pressDent.renderOrder = 4;
    this.pressRing.position.z = 0.002;
    this.pressDent.position.z = 0.0015;
    this.pressMarker.add(this.pressDent, this.pressRing);
    this.pressMarker.visible = false;

    this.scene.add(this.camera, this.hemisphere, this.floor, this.shadow, this.pressMarker);
  }

  private organMaterial(name: string, context: boolean): THREE.MeshStandardMaterial {
    const materials = this.materials!;
    const tint = organTint(name);
    const key = `${tint}:${context}`;
    let material = materials.organs.get(key);
    if (!material) {
      material = new THREE.MeshStandardMaterial({ color: tint, roughness: 0.6, metalness: 0 });
      if (context) Object.assign(material, { transparent: true, depthWrite: false, opacity: 0.55 });
      addGlow(material, this.uniforms!, { rim: 0 });
      materials.organs.set(key, material);
    }
    return material;
  }

  private addParts(parts: readonly Part[]): void {
    for (const part of parts) {
      const mesh = new THREE.Mesh(part.geometry);
      mesh.name = part.name;
      mesh.userData.system = part.system;
      mesh.matrixAutoUpdate = false;
      this.meshes.set(part.name, mesh);
      this.scene.add(mesh);
    }
  }

  private applyVisibility(): void {
    const materials = this.materials;
    if (!materials) return;
    const deep = new Set(this.focusRegions().flatMap((region) => region.deep));
    const source = this.pattern?.kind === 'referred' ? this.pattern.sourceMesh : null;
    // With nerves on, a glowing patch of skin must stay see-through enough to show the nerve glowing under it.
    this.uniforms!.uGlowLift.value = this.layers.nerves ? 0.35 : 0.88;
    for (const [name, mesh] of this.meshes) {
      const system = mesh.userData.system as System;
      const layerOn = this.layers[LAYER_OF[system]];
      mesh.renderOrder = RENDER_ORDER[system];
      if (name === source) {
        mesh.material = materials.source;
        mesh.renderOrder = RENDER_ORDER.source;
        mesh.visible = true;
        continue;
      }
      switch (system) {
        case 'skin':
          mesh.material = materials.skin;
          mesh.visible = layerOn;
          break;
        case 'skeleton':
          mesh.material = materials.skeleton;
          mesh.visible = layerOn || deep.has(name);
          break;
        case 'organ':
          // Organs shown only for context stay see-through so a referred pain's source organ shows behind the lungs.
          mesh.material = this.organMaterial(name, !layerOn);
          mesh.visible = layerOn || deep.has(name);
          break;
        case 'nerve':
          mesh.material = materials.nerve;
          mesh.visible = layerOn || deep.has(name);
          break;
        case 'muscle':
          // Muscles shown only for context stay see-through so they never hide the nerve or organ under them.
          mesh.material = layerOn ? materials.muscle : materials.muscleContext;
          mesh.visible = layerOn || deep.has(name);
          break;
      }
    }
  }

  /** Starts loading muscles.glb when the muscles layer or a focused region needs it. */
  private ensureMuscles(): void {
    const sex = this.shownSex;
    if (this.musclesLoaded || !sex) return;
    const deepMissing = this.focusRegions().some((region) => region.deep.some((name) => !this.meshes.has(name)));
    if (!this.layers.muscles && !deepMissing) return;
    this.musclesLoaded = getHub()
      .load('muscles', sex)
      .then((parts) => {
        if (this.disposed || this.shownSex !== sex) return;
        this.startFade(DURATION.base);
        this.addParts(parts);
        this.musclesShown = true;
        this.applyVisibility();
        this.reportLoad();
        this.markDirty();
      })
      .catch((error: unknown) => {
        if (this.shownSex !== sex) return;
        this.loadFailed = true;
        this.reportLoad();
        throw error;
      });
  }

  private applyTheme(): void {
    const dark =
      this.themeOption === 'dark' ||
      (this.themeOption === 'auto' &&
        getComputedStyle(document.documentElement).colorScheme.includes('dark') &&
        matchMedia('(prefers-color-scheme: dark)').matches);
    this.theme = dark ? 'dark' : 'light';
    const colors = THEMES[this.theme];
    this.colors = colors;
    const materials = this.materials!;
    this.scene.background = new THREE.Color(colors.background);
    this.hemisphere.color.set(dark ? 0xc9d6e0 : 0xffffff);
    this.hemisphere.groundColor.set(colors.floor);
    this.hemisphere.intensity = dark ? 1.2 : 1.9;
    materials.skin.color.set(colors.skin);
    materials.skin.opacity = colors.skinOpacity;
    materials.skeleton.color.set(colors.skeleton);
    materials.skeleton.opacity = colors.skeletonOpacity;
    materials.nerve.color.set(colors.nerve);
    materials.muscle.color.set(colors.muscle);
    materials.muscleContext.color.set(colors.muscle);
    setGlowHues(this.uniforms!, colors.hues);
    this.setFloor(colors);
    for (const material of [this.pressRing.material, this.pressDent.material] as THREE.MeshBasicMaterial[]) {
      material.color.set(colors.press);
    }
    this.markDirty();
  }

  private setFloor(colors: ThemeColors): void {
    const floor = this.floor.material as THREE.MeshBasicMaterial;
    floor.map?.dispose();
    floor.map = radialTexture([
      [0, colors.floor, 1],
      [0.35, colors.floor, 1],
      [1, colors.background, 1],
    ]);
    floor.needsUpdate = true;
    const shadow = this.shadow.material as THREE.MeshBasicMaterial;
    shadow.map?.dispose();
    shadow.map = radialTexture([
      [0, colors.shadow, this.theme === 'dark' ? 0.5 : 0.28],
      [0.45, colors.shadow, this.theme === 'dark' ? 0.22 : 0.1],
      [1, colors.shadow, 0],
    ]);
    shadow.needsUpdate = true;
  }

  private startPress(id: RegionId, point: THREE.Vector3, normal: THREE.Vector3): void {
    this.input = { pressing: id, releasedAtSec: null };
    this.placePress(point, normal);
    this.onPressChange(true);
    this.markDirty();
  }

  private placePress(point: THREE.Vector3, normal: THREE.Vector3): void {
    this.pressMarker.position.copy(point);
    this.pressMarker.lookAt(point.clone().add(normal));
  }

  private hitPressRegion(event: PointerEvent): { point: THREE.Vector3; normal: THREE.Vector3 } | null {
    const id = this.pattern ? pressRegion(this.pattern) : null;
    if (!id || !this.canvas) return null;
    const hit = this.skinHitAt(event.clientX, event.clientY, false);
    if (!hit?.face) return null;
    const region = this.regions[id];
    if (hit.point.distanceTo(new THREE.Vector3(...region.anchor)) > Math.max(region.radius * HIT_SLACK, MIN_HIT_RADIUS)) return null;
    return { point: hit.point, normal: hit.face.normal.clone().transformDirection(hit.object.matrixWorld) };
  }

  private skinHitAt(clientX: number, clientY: number, visibleOnly: boolean): THREE.Intersection | null {
    if (!this.canvas) return null;
    const box = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - box.left) / box.width) * 2 - 1, -((clientY - box.top) / box.height) * 2 + 1);
    const skin = [...this.meshes.values()].filter((mesh) => mesh.userData.system === 'skin' && (!visibleOnly || mesh.visible));
    return outerSkinHit(this.camera, skin, ndc, new THREE.Vector2(2 / box.width, 2 / box.height));
  }

  /** The region under a client position on the skin, from the regions a click may choose. */
  private regionAt(clientX: number, clientY: number): RegionId | null {
    const hit = this.skinHitAt(clientX, clientY, true);
    if (!hit) return null;
    return regionAtPoint([hit.point.x, hit.point.y, hit.point.z], hit.object.name, this.regions, PICKABLE_REGIONS);
  }

  private listen(canvas: HTMLCanvasElement): void {
    const on = <E extends Event>(target: EventTarget, type: string, handler: (event: E) => void, options?: AddEventListenerOptions) => {
      const listener = handler as (event: Event) => void;
      target.addEventListener(type, listener, options);
      this.cleanups.push(() => target.removeEventListener(type, listener, options));
    };

    // Capture phase so a press on the region reaches us before OrbitControls turns it into an orbit.
    on(
      canvas,
      'pointerdown',
      (event: PointerEvent) => {
        this.engaged = true;
        this.usedAtMs = performance.now();
        this.wake();
        if (event.button === 0) this.pointerDown = { x: event.clientX, y: event.clientY, ms: performance.now() };
        if (event.button !== 0 || !this.pattern) return;
        const hit = this.hitPressRegion(event);
        if (!hit) return;
        event.stopImmediatePropagation();
        event.preventDefault();
        canvas.setPointerCapture(event.pointerId);
        this.pressPointer = event.pointerId;
        this.pointerDown = null;
        this.startPress(pressRegion(this.pattern)!, hit.point, hit.normal);
      },
      { capture: true },
    );
    on(canvas, 'pointerup', (event: PointerEvent) => {
      const down = this.pointerDown;
      this.pointerDown = null;
      if (!down || !this.onPick || !this.mounted) return;
      const still = Math.hypot(event.clientX - down.x, event.clientY - down.y) < CLICK_SLOP_PX;
      if (still && performance.now() - down.ms < CLICK_MS) this.onPick(this.regionAt(event.clientX, event.clientY));
    });
    on(canvas, 'pointermove', (event: PointerEvent) => {
      if (!this.onHover || !this.mounted || event.pointerType === 'touch' || this.hoverFrame) return;
      const { clientX, clientY } = event;
      this.hoverFrame = requestAnimationFrame(() => {
        this.hoverFrame = 0;
        this.onHover?.(this.pointerDown ? null : this.regionAt(clientX, clientY), clientX, clientY);
      });
    });
    this.cleanups.push(() => cancelAnimationFrame(this.hoverFrame));
    const release = (event: PointerEvent) => {
      if (event.pointerId === this.pressPointer) this.release();
    };
    on(canvas, 'pointerup', release);
    on(canvas, 'pointercancel', release);
    on(canvas, 'pointermove', () => this.wake());
    on(canvas, 'pointerenter', () => {
      this.engaged = true;
      this.wake();
    });
    on(canvas, 'pointerleave', (event: PointerEvent) => {
      if (this.pressPointer === null) this.engaged = false;
      this.onHover?.(null, event.clientX, event.clientY);
    });
    on(
      canvas,
      'wheel',
      (event: WheelEvent) => {
        if (!event.ctrlKey) return;
        event.preventDefault();
        this.zoomBy(Math.exp(event.deltaY * 0.01));
      },
      { passive: false },
    );

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = motion.matches;
    on(motion, 'change', () => {
      this.reducedMotion = motion.matches;
      // Asked for less motion mid-way: whatever is moving arrives now.
      if (this.reducedMotion) {
        this.spin = null;
        this.pulseAt = null;
        this.settleLights();
        Object.assign(this.patternLight, spring(1));
        if (this.transitioning) this.reframe(false);
      }
      this.markDirty();
    });
    on(matchMedia('(prefers-color-scheme: dark)'), 'change', () => this.applyTheme());

    const intersection = new IntersectionObserver(
      ([entry]) => {
        this.visibleRatio = entry?.isIntersecting ? Math.max(entry.intersectionRatio, 0.001) : 0;
        this.markDirty();
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    intersection.observe(canvas);
    this.cleanups.push(() => intersection.disconnect());
    const resize = new ResizeObserver(() => this.resize());
    resize.observe(canvas);
    this.cleanups.push(() => resize.disconnect());
  }

  private zoomBy(factor: number): void {
    const controls = this.controls;
    if (!controls) return;
    this.transitioning = false;
    this.userMoved = true;
    const offset = this.camera.position.clone().sub(controls.target);
    offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance));
    this.camera.position.copy(controls.target).add(offset);
    this.markDirty();
  }

  private resize(): void {
    const canvas = this.canvas;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (width === this.pixelWidth && height === this.pixelHeight) return;
    this.pixelWidth = canvas.width = width;
    this.pixelHeight = canvas.height = height;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    if (!this.userMoved) this.reframe(false);
    this.markDirty();
  }

  private markDirty(): void {
    this.dirty = true;
    this.wake();
  }

  private wake(): void {
    if (this.mounted && !this.disposed) getHub().start();
  }
}

function radialTexture(stops: readonly (readonly [offset: number, color: string, alpha: number])[]): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d')!;
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [offset, color, alpha] of stops) {
    const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(color.slice(i, i + 2), 16));
    gradient.addColorStop(offset, `rgba(${r}, ${g}, ${b}, ${alpha})`);
  }
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
