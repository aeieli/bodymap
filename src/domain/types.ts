import type { DiseaseCare, resolveDiseaseCare } from './care';
import type { ChapterId } from './chapters';
import type { DepartmentId } from './departments';
import type { Sex } from './sex';

export type Vec3 = readonly [number, number, number];

export const REGION_IDS = [
  'head', 'forehead', 'temple', 'occiput', 'face-jaw', 'eye', 'ear', 'throat', 'neck',
  'shoulder-l', 'shoulder-r', 'chest-center', 'chest-l', 'chest-r', 'breast', 'upper-back', 'scapula', 'mid-back',
  'arm-l-inner', 'arm-r', 'elbow', 'forearm', 'wrist-hand-l', 'wrist-hand-r',
  'epigastrium', 'ruq', 'luq', 'periumbilical', 'rlq', 'llq', 'suprapubic',
  'flank-l', 'flank-r', 'lower-back', 'sacrum', 'buttock', 'hip', 'thigh-front', 'thigh-back', 'knee', 'knee-back',
  'shin', 'calf', 'ankle-foot', 'heel', 'groin', 'skin-dermatome', 'whole-body',
] as const;
export type RegionId = (typeof REGION_IDS)[number];

export type Side = 'front' | 'back' | 'both';

export interface Region {
  id: RegionId;
  anchor: Vec3;
  radius: number;
  side: Side;
  /** Skin-region node names in public/models/body-core.glb. */
  skin: readonly string[];
  /** Organ, muscle, bone and nerve node names to show under the skin; muscles live in muscles.glb. */
  deep: readonly string[];
  /**
   * Skin strips shared with other regions, such as the spine's midline strip: a click on one picks the nearest of the
   * regions that list it. Not part of the region's patch, so they move neither its anchor nor its radius.
   */
  pick: readonly string[];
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

// Everyday words for a pain type, for lookup flows where the medical term must not be the first thing people read.
export interface PainPlain {
  // A tag-sized phrase: 一阵一阵.
  short: string;
  // The two lines on a finder card: 一阵一阵 / 紧了又松.
  card: readonly [string, string];
}

export interface PainType {
  id: string;
  name: string;
  en: string;
  plain: PainPlain;
  // Position in the symptom finder's card grid, for the pain types a layperson can recognise in themselves.
  pickable?: number;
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

export const SYMPTOM_GROUPS = ['pain', 'general', 'breathing-heart', 'digestion', 'urinary', 'head-face', 'skin', 'limbs-joints', 'sleep'] as const;
export type SymptomGroup = (typeof SYMPTOM_GROUPS)[number];

// Emergency signs for causes of a symptom that the site has no condition for (ectopic pregnancy behind lower belly
// pain). The symptom page lists them with the emergency signs of its conditions.
export interface SymptomSafety {
  redFlags: readonly string[];
  sources: readonly Source[];
  // Internal notes for the clinician reviewer; never rendered.
  review: readonly string[];
}

export interface Symptom {
  id: string;
  name: string;
  // Everyday words people type when searching; an alias may belong to several symptoms (肚子疼).
  aliases: readonly string[];
  group: SymptomGroup;
  regions: readonly RegionId[];
  painTypes?: readonly string[];
  // Consumer-edition symptom topic on msdmanuals.cn.
  msd?: string;
  safety?: SymptomSafety;
}

export interface Exam {
  id: string;
  name: string;
  plain: string;
  // An instrument goes inside the body (endoscope, catheter, needle into a joint or muscle); a blood draw does not count.
  invasive: boolean;
  radiation: boolean;
}

// How soon someone with the typical presentation should be seen. 'emergency': call 120 or go to 急诊 now;
// 'soon': within a day or two; 'routine': book an ordinary outpatient visit.
export const URGENCIES = ['emergency', 'soon', 'routine'] as const;
export type Urgency = (typeof URGENCIES)[number];

// How a pain started. 'sudden': at its worst within seconds to minutes. 'hours': got worse over a few hours.
// 'gradual': came on over days or longer.
export const ONSETS = ['sudden', 'hours', 'gradual'] as const;
export type Onset = (typeof ONSETS)[number];

// How long the pain has lasted so far. 'minutes': under an hour. 'hours': a few hours. 'days': a day up to a week.
// 'weeks': over a week. 'months': coming back, or never quite gone, for over a month.
export const DURATIONS = ['minutes', 'hours', 'days', 'weeks', 'months'] as const;
export type Duration = (typeof DURATIONS)[number];

/** The top of the 0-10 pain scale: 0 is no pain, 10 the worst pain imaginable. */
export const PAIN_LEVEL_MAX = 10;

/** How a disease's pain typically behaves, for matching what someone says about their own pain. */
export interface PainCourse {
  /** The typical range on the 0-10 scale, both ends included. */
  severity: { min: number; max: number };
  onset: Onset;
  /** Every duration the typical course fits; pain that comes back in attacks can fit a short one and 'months'. */
  duration: readonly Duration[];
}

export interface DiseaseSymptom {
  symptom: string;
  note?: string;
}

export interface DiseasePain extends PainCourse {
  painType: string;
  // Located on this disease's own regions, unlike the pain type's demonstration pattern.
  pattern: Pattern;
}

export interface Disease {
  id: string;
  name: string;
  en: string;
  icd11?: string;
  chapter: ChapterId;
  // Only for diseases one sex alone can have (痛经); filters the finder and directory once a sex is chosen.
  sex?: Sex;
  regions: readonly RegionId[];
  symptoms: readonly DiseaseSymptom[];
  // Free-text detail that is not a symptom: triggers, course, who gets it.
  signs: readonly string[];
  pain: readonly DiseasePain[];
  // The course of the disease as a whole, present exactly when `pain` is empty (sources that say how bad and how fast
  // but not what kind of pain), so level, onset and duration answers still reorder it.
  course?: PainCourse;
  vitals: readonly string[];
  careRoute: DiseaseCare;
  care: ReturnType<typeof resolveDiseaseCare>['care'];
  conditionalCare?: ReturnType<typeof resolveDiseaseCare>['conditionalCare'];
  urgency: Urgency;
  // All linked departments, in route order.
  departments: readonly DepartmentId[];
  // Usual first exam first.
  exams: readonly string[];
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
  measurement: 'direct' | 'estimate' | 'alert';
  notes: string;
}

export interface VitalBand {
  id: string;
  label: string;
  range: string;
  action?: { text: string; showInResult: boolean };
  severity: 'low' | 'normal' | 'elevated' | 'high' | 'critical';
  // Marks the band most people mean by normal when a reading has several normal bands (heart rate: athletes, adults).
  usual?: boolean;
  feelings: readonly string[];
  regions: readonly RegionId[];
}

export interface PressureLimits {
  min?: number; // Inclusive.
  below?: number; // Exclusive.
}

export interface BloodPressureRule {
  /** Band for unmatched readings, or null when the edition does not classify them. */
  defaultBand: string | null;
  /** First matching row wins. Unspecified axes are ignored. */
  thresholds: readonly {
    band: string;
    match: 'any' | 'all';
    systolic?: PressureLimits;
    diastolic?: PressureLimits;
    showSplit?: boolean;
  }[];
}

export interface Vital {
  id: string;
  name: string;
  en: string;
  unit: string;
  secondaryUnit?: string;
  bpRule?: BloodPressureRule;
  seo?: { title?: string; lead?: string; description?: string };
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
