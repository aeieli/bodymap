import type { HotSpot, Pattern, PointerInput, Region, RegionId, Vec3 } from './types';

export type RegionMap = Readonly<Record<RegionId, Region>>;

export const PULSE_ATTACK_FRACTION = 0.06;
export const REFERRED_DELAY_FRACTION = 0.15;
export const REBOUND_PRESSED_LEVEL = 0.2;
export const REBOUND_DECAY_SEC = 1.5;
export const LANCINATE_FLASH_SEC = 0.12;
const RADIATE_TRAIL_STEPS = 6;
const RADIATE_TRAIL_SPACING = 0.035;
const LANCINATE_SAMPLES_PER_SEGMENT = 3;

const TAU = 2 * Math.PI;

const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));
// This form returns b exactly at u = 1, so a path's last spot sits exactly on its last anchor.
const lerp = (a: number, b: number, u: number): number => (1 - u) * a + u * b;
const lerpVec = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const distance = (a: Vec3, b: Vec3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function cyclePhase(tSec: number, periodSec: number): number {
  const p = (tSec / periodSec) % 1;
  return p < 0 ? p + 1 : p;
}

// 0 at the start of a cycle, 1 at its middle, back to 0 at its end.
function swell(phase: number): number {
  return 0.5 - 0.5 * Math.cos(TAU * phase);
}

// Integer hash (murmur3 finalizer) so lancinating flashes look random but are a pure function of t.
function hash01(n: number): number {
  let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function glow(at: { anchor: Vec3; radius: number }, intensity: number, hue: HotSpot['hue']): HotSpot {
  return { position: at.anchor, radius: at.radius, intensity: clamp01(intensity), hue, shape: 'glow' };
}

function ring(at: Region, radius: number, intensity: number, hue: HotSpot['hue']): HotSpot {
  return { position: at.anchor, radius, intensity: clamp01(intensity), hue, shape: 'ring' };
}

type Path = readonly [Region, ...Region[]];

function resolvePath(regions: RegionMap, ids: readonly [RegionId, ...RegionId[]]): Path {
  const [first, ...rest] = ids;
  return [regions[first], ...rest.map((id) => regions[id])];
}

// Arc-length parameterized so the travelling peak moves at constant speed however unevenly the anchors are spaced.
function pointOnPath(path: Path, u: number): { anchor: Vec3; radius: number } {
  const [first, ...rest] = path;
  const segments: { from: Region; to: Region; length: number }[] = [];
  let previous = first;
  for (const to of rest) {
    segments.push({ from: previous, to, length: distance(previous.anchor, to.anchor) });
    previous = to;
  }
  let remaining = clamp01(u) * segments.reduce((sum, s) => sum + s.length, 0);
  for (const { from, to, length } of segments) {
    if (remaining <= length) {
      const f = length === 0 ? 0 : remaining / length;
      return { anchor: lerpVec(from.anchor, to.anchor, f), radius: lerp(from.radius, to.radius, f) };
    }
    remaining -= length;
  }
  return previous;
}

export function evaluate(pattern: Pattern, regions: RegionMap, tSec: number, input: PointerInput): HotSpot[] {
  switch (pattern.kind) {
    case 'steady': {
      const breath = swell(cyclePhase(tSec, pattern.breatheSec));
      return [glow(regions[pattern.region], pattern.level * (0.75 + 0.25 * breath), 'ache')];
    }
    case 'pulse': {
      const u = cyclePhase(tSec, 60 / pattern.bpm);
      const envelope =
        u < PULSE_ATTACK_FRACTION
          ? u / PULSE_ATTACK_FRACTION
          : Math.exp((-6 * (u - PULSE_ATTACK_FRACTION)) / (1 - PULSE_ATTACK_FRACTION));
      return [glow(regions[pattern.region], 0.15 + 0.85 * envelope, 'ache')];
    }
    case 'colic': {
      const u = cyclePhase(tSec, pattern.periodSec);
      const active = 1 - pattern.restRatio;
      const wave = u < active ? Math.sin((Math.PI * u) / active) ** 2 : 0;
      return [glow(regions[pattern.region], 0.05 + 0.95 * wave, 'sharp')];
    }
    case 'radiate': {
      const path = resolvePath(regions, pattern.path);
      const head = cyclePhase(tSec, pattern.travelSec);
      const spots = [glow(path[0], 0.35, 'ache')];
      for (let k = RADIATE_TRAIL_STEPS; k >= 0; k--) {
        const u = head - k * RADIATE_TRAIL_SPACING;
        if (u < 0) continue;
        const intensity = k === 0 ? 1 : 0.7 * (1 - k / (RADIATE_TRAIL_STEPS + 1));
        spots.push(glow(pointOnPath(path, u), intensity, 'sharp'));
      }
      return spots;
    }
    case 'referred': {
      const sourceWave = swell(cyclePhase(tSec, pattern.periodSec));
      const targetWave = swell(cyclePhase(tSec - REFERRED_DELAY_FRACTION * pattern.periodSec, pattern.periodSec));
      return [
        glow(regions[pattern.source], 0.3 + 0.7 * sourceWave, 'source'),
        ...pattern.targets.map((id) => glow(regions[id], 0.2 + 0.7 * targetWave, 'ache')),
      ];
    }
    case 'migrate': {
      const u = clamp01(tSec / pattern.durationSec);
      return [glow(regions[pattern.from], 1 - u, 'ache'), glow(regions[pattern.to], u, 'ache')];
    }
    case 'tender':
      return [glow(regions[pattern.region], input.pressing === pattern.region ? 0.9 : 0, 'sharp')];
    case 'rebound': {
      const region = regions[pattern.region];
      if (input.pressing === pattern.region) return [glow(region, REBOUND_PRESSED_LEVEL, 'ache')];
      if (input.releasedAtSec === null || tSec < input.releasedAtSec) return [glow(region, 0, 'sharp')];
      const sinceRelease = tSec - input.releasedAtSec;
      return [glow(region, Math.exp((-3 * sinceRelease) / REBOUND_DECAY_SEC), 'sharp')];
    }
    case 'lancinate': {
      // One flash per meanGapSec slot at a hashed offset: mean gap is exact and flashes never overlap a slot edge.
      const slot = Math.floor(tSec / pattern.meanGapSec);
      const latestStart = Math.max(0, pattern.meanGapSec - LANCINATE_FLASH_SEC);
      const flashStart = slot * pattern.meanGapSec + hash01(slot) * latestStart;
      const sinceFlash = tSec - flashStart;
      const intensity = sinceFlash >= 0 && sinceFlash < LANCINATE_FLASH_SEC ? 1 - sinceFlash / LANCINATE_FLASH_SEC : 0;
      const path = resolvePath(regions, pattern.path);
      const samples = (path.length - 1) * LANCINATE_SAMPLES_PER_SEGMENT;
      return Array.from({ length: samples + 1 }, (_, i) =>
        glow(pointOnPath(path, samples === 0 ? 0 : i / samples), intensity, 'sharp'),
      );
    }
    case 'squeeze': {
      const region = regions[pattern.region];
      const grip = Math.sin(Math.PI * cyclePhase(tSec, pattern.periodSec)) ** 2;
      return [ring(region, region.radius * (1.6 - 0.9 * grip), 0.35 + 0.65 * grip, 'ache')];
    }
    case 'burn': {
      const noise =
        (Math.sin(TAU * 7.3 * tSec) + Math.sin(TAU * 11.9 * tSec + 1.3) + Math.sin(TAU * 17.1 * tSec + 2.1)) / 3;
      return [glow(regions[pattern.region], 0.8 + 0.2 * clamp01(pattern.flicker) * noise, 'sharp')];
    }
    case 'spread': {
      const region = regions[pattern.region];
      const u = cyclePhase(tSec, pattern.periodSec);
      const radius = lerp(region.radius, pattern.maxRadius, 1 - (1 - u) ** 2);
      return [glow(region, 0.45, 'ache'), ring(region, radius, 1 - u, 'ache')];
    }
    default: {
      const unreachable: never = pattern;
      throw new Error(`Unknown pattern ${JSON.stringify(unreachable)}`);
    }
  }
}
