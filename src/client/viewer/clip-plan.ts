import { evaluate, REBOUND_DECAY_SEC, type RegionMap } from '../../domain/evaluate';
import type { HotSpot, PainType, Pattern, PatternKind, PointerInput, RegionId } from '../../domain/types';
import { PRESS_RESPONSE, type ScriptedFrame } from './body-viewer';
import type { ViewName } from './framing';
import type { Layers } from './layers';
import { patternRegions } from '../../domain/pattern-regions';
import { MIGRATE_HOLD_SEC, playbackTime, pressRegion } from './playback';
import { stepSpring } from './spring';

export const CLIP_FPS = 24;
/** Card clips in CSS pixels; they are rendered at 2x. */
export const CARD_SIZE = { width: 240, height: 168 } as const;
/** Hero placeholders in CSS pixels; they are rendered at 2x. */
export const STILL_SIZE = { width: 560, height: 760 } as const;
/** Short periods repeat until the clip is at least this long, so the browser's loop restart happens less often. */
export const MIN_CLIP_SEC = 2.4;
/** The burn flicker's three frequencies (7.3, 11.9 and 17.1 Hz in evaluate) all complete whole cycles in 10 s. */
export const BURN_PERIOD_SEC = 10;
/** Lancinating flashes land at a different offset in every slot; two slots show that the gap is irregular. */
export const LANCINATE_LOOP_SLOTS = 2;

/** A press loop: rest, press and hold, release, then wait until the pain has faded before the next press. */
interface PressScript {
  pressSec: number;
  releaseSec: number;
  periodSec: number;
}

// The rebound loop waits two decay constants after release; by then the spike is under 1/255 and the cut is invisible.
const PRESS_SCRIPTS: Readonly<Record<'tender' | 'rebound', PressScript>> = {
  tender: { pressSec: 0.6, releaseSec: 2.0, periodSec: 3.2 },
  rebound: { pressSec: 0.6, releaseSec: 2.2, periodSec: 2.2 + 2 * REBOUND_DECAY_SEC },
};

/** The shortest span after which the drawn frame returns to where it started. */
export function loopPeriodSec(pattern: Pattern): number {
  switch (pattern.kind) {
    case 'steady':
      return pattern.breatheSec;
    case 'pulse':
      return 60 / pattern.bpm;
    case 'colic':
    case 'referred':
    case 'squeeze':
    case 'spread':
      return pattern.periodSec;
    case 'radiate':
      return pattern.travelSec;
    case 'migrate':
      return pattern.durationSec + MIGRATE_HOLD_SEC;
    case 'lancinate':
      return LANCINATE_LOOP_SLOTS * pattern.meanGapSec;
    case 'burn':
      return BURN_PERIOD_SEC;
    case 'tender':
    case 'rebound':
      return PRESS_SCRIPTS[pattern.kind].periodSec;
  }
}

const NO_INPUT: PointerInput = { pressing: null, releasedAtSec: null };

function pressFrame(region: RegionId, script: PressScript, tSec: number): ScriptedFrame {
  const { pressSec, releaseSec, periodSec } = script;
  const phase = ((tSec % periodSec) + periodSec) % periodSec;
  if (phase < pressSec) {
    // Still fading from the previous loop's release, so the frame after the last one is this loop's first frame.
    return { t: phase, input: { pressing: null, releasedAtSec: releaseSec - periodSec }, press: 0 };
  }
  const pushed = { value: 0, velocity: 0 };
  if (phase < releaseSec) {
    stepSpring(pushed, 1, phase - pressSec, PRESS_RESPONSE);
    return { t: phase, input: { pressing: region, releasedAtSec: null }, press: pushed.value };
  }
  stepSpring(pushed, 1, releaseSec - pressSec, PRESS_RESPONSE);
  stepSpring(pushed, 0, phase - releaseSec, PRESS_RESPONSE);
  return { t: phase, input: { pressing: null, releasedAtSec: releaseSec }, press: pushed.value };
}

/** What the viewer is told to draw at clip time `tSec`. Patterns that move on their own get the clock as is. */
export function clipFrame(pattern: Pattern, tSec: number): ScriptedFrame {
  if (pattern.kind === 'tender' || pattern.kind === 'rebound') return pressFrame(pattern.region, PRESS_SCRIPTS[pattern.kind], tSec);
  return { t: tSec, input: NO_INPUT, press: 0 };
}

/** The hot spots the viewer draws for this frame, with the migration fade folded into each intensity. */
export function drawnSpots(pattern: Pattern, regions: RegionMap, frame: ScriptedFrame): HotSpot[] {
  if (pressRegion(pattern)) return evaluate(pattern, regions, frame.t, frame.input);
  const { t, gain } = playbackTime(pattern, frame.t);
  return evaluate(pattern, regions, t, NO_INPUT).map((spot) => ({ ...spot, intensity: spot.intensity * gain }));
}

const totalLight = (spots: readonly HotSpot[]) => spots.reduce((sum, spot) => sum + spot.intensity, 0);

// Kinds whose brightest frame is not the one that explains them: a radiating pain at its start has not travelled yet,
// a migration is brightest while it sits still at one end, and a press pattern hurts only at its scripted moments.
const POSTER_AT: Partial<Record<PatternKind, (pattern: Pattern) => number>> = {
  radiate: (pattern) => 0.7 * loopPeriodSec(pattern),
  migrate: (pattern) => (pattern.kind === 'migrate' ? pattern.durationSec / 2 : 0),
  tender: () => (PRESS_SCRIPTS.tender.pressSec + PRESS_SCRIPTS.tender.releaseSec) / 2,
  rebound: () => PRESS_SCRIPTS.rebound.releaseSec,
};

/** What the camera frames and which layers are on. */
export interface Shot {
  regions: readonly RegionId[];
  view?: ViewName;
  /** How much closer than the live viewer's framing of the same regions. */
  zoom: number;
  layers?: Partial<Layers>;
}

/**
 * Close-ups that differ from framing the pattern's own regions. Referred pain leaves out the jaw so the heart and the
 * left arm fill the card; tearing pain runs from chest to back, which only a side view shows at once; the press
 * patterns on the lower abdomen take in the navel so the frame sits above the groin.
 */
export const CLIP_SHOTS: Readonly<Record<string, Partial<Shot>>> = {
  'referred-pain': { regions: ['chest-center', 'chest-l', 'shoulder-l', 'arm-l-inner'], view: 'front' },
  colic: { regions: ['flank-l', 'periumbilical'], view: 'front' },
  'radiating-pain': { view: 'back', zoom: 1.3, layers: { nerves: true } },
  'traction-pain': { view: 'back', zoom: 1.3, layers: { nerves: true } },
  'tearing-pain': { view: 'side' },
  'spreading-pain': { view: 'side', zoom: 1.3 },
  'lancinating-pain': { view: 'side', zoom: 1.2, layers: { nerves: true } },
  'throbbing-pain': { zoom: 1.4 },
  'wandering-pain': { view: 'front', zoom: 1.2 },
  'distending-pain': { regions: ['ruq', 'epigastrium'], zoom: 1.1 },
  tenderness: { regions: ['rlq', 'periumbilical'], zoom: 1.2 },
  'rebound-tenderness': { regions: ['rlq', 'periumbilical'], zoom: 1.2 },
  hyperalgesia: { zoom: 1.2 },
};

export function shotFor(painType: PainType): Shot {
  return { regions: patternRegions(painType.pattern), zoom: 1, ...CLIP_SHOTS[painType.id] };
}

export interface ClipPlan {
  /** Whole loop periods, at least MIN_CLIP_SEC. */
  durationSec: number;
  frameCount: number;
  /** The brightest frame, unless POSTER_AT names a better moment. */
  posterSec: number;
}

export function clipPlan(pattern: Pattern, regions: RegionMap): ClipPlan {
  const period = loopPeriodSec(pattern);
  const durationSec = period * Math.ceil(MIN_CLIP_SEC / period - 1e-9);
  const frameCount = Math.round(durationSec * CLIP_FPS);
  const fixed = POSTER_AT[pattern.kind];
  return { durationSec, frameCount, posterSec: fixed ? fixed(pattern) : brightestFrameSec(pattern, regions, durationSec, frameCount) };
}

/** The time of the brightest frame, the earliest one on a tie. */
function brightestFrameSec(pattern: Pattern, regions: RegionMap, durationSec: number, frameCount: number): number {
  let best = 0;
  let bestLight = -1;
  for (let i = 0; i < frameCount; i++) {
    const t = (i * durationSec) / frameCount;
    const light = totalLight(drawnSpots(pattern, regions, clipFrame(pattern, t)));
    if (light > bestLight + 1e-9) {
      best = t;
      bestLight = light;
    }
  }
  return best;
}

/** The clip time of frame `index`; frames divide the loop evenly, and frame `frameCount` would be frame 0 again. */
export function frameSec(plan: ClipPlan, index: number): number {
  return (index * plan.durationSec) / plan.frameCount;
}
