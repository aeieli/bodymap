import { evaluate, type RegionMap } from '../../domain/evaluate';
import type { HotSpot, Pattern, PointerInput, RegionId } from '../../domain/types';

/** Every region a pattern touches, in the order it names them, without repeats. */
export function patternRegions(pattern: Pattern): RegionId[] {
  const ids: RegionId[] = (() => {
    switch (pattern.kind) {
      case 'radiate':
      case 'lancinate':
        return [...pattern.path];
      case 'referred':
        return [pattern.source, ...pattern.targets];
      case 'migrate':
        return [pattern.from, pattern.to];
      default:
        return [pattern.region];
    }
  })();
  return [...new Set(ids)];
}

/** The region a press drives, for the two kinds whose pain answers a press. */
export function pressRegion(pattern: Pattern): RegionId | null {
  return pattern.kind === 'tender' || pattern.kind === 'rebound' ? pattern.region : null;
}

export const MIGRATE_HOLD_SEC = 1.6;
export const LOOP_FADE_SEC = 0.4;

/**
 * Maps the viewer's running clock to the pattern's time. Every kind except `migrate` is already periodic or driven by
 * a press, so it runs as is. A migration ends at its destination, so the demo holds there, fades out, and starts over;
 * `gain` fades the whole frame so the restart is not a jump in brightness.
 */
export function playbackTime(pattern: Pattern, elapsedSec: number): { t: number; gain: number } {
  if (pattern.kind !== 'migrate') return { t: elapsedSec, gain: 1 };
  const loop = pattern.durationSec + MIGRATE_HOLD_SEC;
  const t = elapsedSec % loop;
  const fadeIn = Math.min(1, t / LOOP_FADE_SEC);
  const fadeOut = Math.min(1, (loop - t) / LOOP_FADE_SEC);
  return { t, gain: Math.min(fadeIn, fadeOut) };
}

const NO_INPUT: PointerInput = { pressing: null, releasedAtSec: null };
const RADIATE_STILLS = [0.12, 0.37, 0.62, 0.87];
const SAMPLES = 240;

function cycleSec(pattern: Pattern): number {
  switch (pattern.kind) {
    case 'steady':
      return pattern.breatheSec;
    case 'pulse':
      return 60 / pattern.bpm;
    case 'lancinate':
      return pattern.meanGapSec;
    case 'colic':
    case 'referred':
    case 'squeeze':
    case 'spread':
      return pattern.periodSec;
    default:
      return 1;
  }
}

/**
 * The pattern times whose hot spots, drawn together, make one still frame that shows the pattern at its strongest, for
 * reduced motion and for viewers that are not the one animating. Paths show their peak at several points along the
 * way, a migration shows both ends, and a periodic pattern shows the sample of its first cycle with the most light.
 */
export function stillTimes(pattern: Pattern, regions: RegionMap): number[] {
  switch (pattern.kind) {
    case 'radiate':
      return RADIATE_STILLS.map((u) => u * pattern.travelSec);
    case 'migrate':
      return [0, pattern.durationSec];
    case 'tender':
    case 'rebound':
      return [0];
    default: {
      const cycle = cycleSec(pattern);
      let best = 0;
      let bestLight = -1;
      for (let i = 0; i < SAMPLES; i++) {
        const t = (i / SAMPLES) * cycle;
        const light = evaluate(pattern, regions, t, NO_INPUT).reduce((sum, s) => sum + s.intensity, 0);
        if (light > bestLight + 1e-9) {
          best = t;
          bestLight = light;
        }
      }
      return [best];
    }
  }
}

export function stillSpots(pattern: Pattern, regions: RegionMap): HotSpot[] {
  return stillTimes(pattern, regions).flatMap((t) => evaluate(pattern, regions, t, NO_INPUT));
}
