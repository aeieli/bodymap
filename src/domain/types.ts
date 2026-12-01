import type { ChapterId } from './chapters';

export type Vec3 = readonly [number, number, number];

export const REGION_IDS = [
  'head', 'forehead', 'temple', 'occiput', 'face-jaw', 'eye', 'ear', 'throat', 'neck',
  'shoulder-l', 'shoulder-r', 'chest-center', 'chest-l', 'chest-r', 'upper-back',
  'arm-l-inner', 'arm-r', 'elbow', 'wrist-hand-l', 'wrist-hand-r',
  'epigastrium', 'ruq', 'luq', 'periumbilical', 'rlq', 'llq', 'suprapubic',
  'flank-l', 'flank-r', 'lower-back', 'buttock', 'thigh-back', 'knee', 'calf',
  'ankle-foot', 'heel', 'groin', 'skin-dermatome', 'whole-body',
] as const;
export type RegionId = (typeof REGION_IDS)[number];

export type Side = 'front' | 'back' | 'both';

export interface Region {
  id: RegionId;
  zh: string;
  en: string;
  anchor: Vec3;
  radius: number;
  side: Side;
  /** Skin-region node names in public/models/body-core.glb. */
  skin: readonly string[];
  /** Organ, muscle, bone and nerve node names to show under the skin; muscles live in muscles.glb. */
  deep: readonly string[];
}

export type Pattern =
  | { kind: 'steady'; region: RegionId; level: number; breatheSec: number }
  | { kind: 'pulse'; region: RegionId; bpm: number }
  | { kind: 'colic'; region: RegionId; periodSec: number; restRatio: number }
  | { kind: 'radiate'; path: readonly [RegionId, RegionId, ...RegionId[]]; travelSec: number }
  | { kind: 'referred'; source: RegionId; sourceMesh: string; targets: readonly RegionId[]; periodSec: number }
  | { kind: 'migrate'; from: RegionId; to: RegionId; durationSec: number }
  | { kind: 'tender'; region: RegionId }
  | { kind: 'rebound'; region: RegionId }
  | { kind: 'lancinate'; path: readonly [RegionId, ...RegionId[]]; meanGapSec: number }
  | { kind: 'squeeze'; region: RegionId; periodSec: number }
  | { kind: 'burn'; region: RegionId; flicker: number }
  | { kind: 'spread'; region: RegionId; periodSec: number; maxRadius: number };

export type PatternKind = Pattern['kind'];

export interface Source {
  title: string;
  url: string;
}

export interface PainVariant {
  label: string;
  pattern: Pattern;
}

export interface PainType {
  id: string;
  zh: string;
  en: string;
  definition: string;
  mechanism: string;
  examples: readonly string[];
  pattern: Pattern;
  // When present, lists every presentation; `pattern` is one of them and is shown first.
  variants?: readonly PainVariant[];
  sources: readonly Source[];
  // Internal notes for the clinician reviewer; never rendered.
  review: readonly string[];
}

export interface MsdLinks {
  consumer: string | null;
  professional: string | null;
}

export interface Disease {
  id: string;
  zh: string;
  en: string;
  icd11?: string;
  chapter: ChapterId;
  regions: readonly RegionId[];
  painTypes: readonly string[];
  vitals: readonly string[];
  signs: readonly string[];
  // Call 120 or go to the emergency department now.
  redFlags: readonly string[];
  // See a doctor soon (same or next day), not an emergency.
  seeDoctorSoon: readonly string[];
  sources: readonly Source[];
  msd: MsdLinks;
  review: readonly string[];
}

export interface DeviceSupport {
  name: string;
  feature: string;
  measuresDirectly: boolean;
  notes: string;
}

export interface VitalBand {
  label: string;
  range: string;
  severity: 'low' | 'normal' | 'elevated' | 'high' | 'critical';
  feelings: readonly string[];
  regions: readonly RegionId[];
}

export interface Vital {
  id: string;
  zh: string;
  en: string;
  unit: string;
  // The one scale `bands` follow; other scales go in `notes` so bands never mix standards.
  standard: string;
  bands: readonly VitalBand[];
  notes: readonly string[];
  devices: readonly DeviceSupport[];
  sources: readonly Source[];
  review: readonly string[];
}

export interface PointerInput {
  pressing: RegionId | null;
  releasedAtSec: number | null;
}

export interface HotSpot {
  position: Vec3;
  radius: number;
  intensity: number;
  hue: 'ache' | 'sharp' | 'source';
  shape: 'glow' | 'ring';
}
