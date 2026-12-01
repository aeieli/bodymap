import { REGION_GROUPS, type RegionGroupId } from './finder-regions';
import { DURATIONS, ONSETS, PAIN_LEVEL_MAX, type Duration, type Onset, type PainCourse, type Pattern, type RegionId, type Urgency } from './types';

/** What someone said about their own pain. Each answer is left out when they chose "说不清" (cannot say). */
export interface CourseAnswer {
  /** 0-10. */
  level?: number;
  onset?: Onset;
  duration?: Duration;
}

export const COURSE_QUESTIONS = ['level', 'onset', 'duration'] as const;
export type CourseQuestion = (typeof COURSE_QUESTIONS)[number];

/** null: the question was skipped, or the disease's pain has no course to compare with. */
export type CourseFit = 'match' | 'mismatch' | null;
export type CourseFits = Readonly<Record<CourseQuestion, CourseFit>>;

export const NO_COURSE_FIT: CourseFits = { level: null, onset: null, duration: null };

/** The three bands the level slider describes by what the pain stops you doing. */
export type PainLevelBand = 'mild' | 'moderate' | 'severe';

export function painLevelBand(level: number): PainLevelBand {
  return level <= 3 ? 'mild' : level <= 6 ? 'moderate' : 'severe';
}

/**
 * How the 3D body shows a level: the region glows brighter and breathes faster as the level rises. The steady glow's
 * breath is a quarter of its brightness, so a low level stays a dim, slow swell. Unanswered sits between 3 and 7.
 */
export function courseGlow(region: RegionId, level: number | undefined): Pattern {
  const u = level === undefined ? 0.45 : level / PAIN_LEVEL_MAX;
  return { kind: 'steady', region, level: 0.25 + 0.75 * u, breatheSec: 4 - 2.6 * u };
}

export function isPainLevel(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= PAIN_LEVEL_MAX;
}

export const isOnset = (value: string): value is Onset => (ONSETS as readonly string[]).includes(value);
export const isDuration = (value: string): value is Duration => (DURATIONS as readonly string[]).includes(value);

/**
 * How an answer compares with a disease's pain entries. A level inside any entry's range matches, outside every range
 * it does not; an onset or duration matches when any entry has it. A level below every range never counts against an
 * emergency disease: a heart attack in an older person or someone with diabetes can feel mild, and urgency comes from
 * the warning signs, not from how much it hurts.
 */
export function courseFit(answer: CourseAnswer, course: readonly PainCourse[], urgency: Urgency): CourseFits {
  if (course.length === 0) return NO_COURSE_FIT;
  const { level, onset, duration } = answer;
  const fits = (hit: boolean): CourseFit => (hit ? 'match' : 'mismatch');
  let levelFit: CourseFit = null;
  // A range from none to the worst (stroke, hernia) says nothing about the level, so it neither matches nor misses.
  const ranged = course.filter((c) => c.severity.min > 0 || c.severity.max < PAIN_LEVEL_MAX);
  if (level !== undefined && ranged.length > 0) {
    const below = ranged.every((c) => level < c.severity.min);
    levelFit = below && urgency === 'emergency' ? null : fits(ranged.some((c) => level >= c.severity.min && level <= c.severity.max));
  }
  return {
    level: levelFit,
    onset: onset === undefined ? null : fits(course.some((c) => c.onset === onset)),
    duration: duration === undefined ? null : fits(course.some((c) => c.duration.includes(duration))),
  };
}

export const SUDDEN_SEVERE_LEVEL = 7;

/** The parts of the body where sudden severe pain can be a burst or blocked vessel or a twisted organ. */
export type NoticeArea = 'head' | 'chest' | 'back' | 'belly';

const AREA_OF_GROUP: Readonly<Record<RegionGroupId, NoticeArea | null>> = {
  'head-neck': 'head',
  chest: 'chest',
  'back-waist': 'back',
  belly: 'belly',
  'shoulders-arms': null,
  'legs-feet': null,
  'skin-whole': null,
};

const AREA_OF_REGION: ReadonlyMap<RegionId, NoticeArea> = new Map(
  REGION_GROUPS.flatMap((group) => {
    const area = AREA_OF_GROUP[group.id];
    return area ? group.regions.map((region) => [region, area] as const) : [];
  }),
);

export interface EmergencyNotice<D> {
  /** null when no region was picked. */
  area: NoticeArea | null;
  /** Emergency diseases anywhere in that area (chest pain on the left still lists a heart attack), or in any of the four areas when no region was picked. */
  diseases: D[];
}

/**
 * Pain that was at its worst within minutes and is 7 or more out of 10, in the head, chest, back or belly, gets an
 * emergency notice whatever the ranking says (a torn aorta, bleeding around the brain, a heart attack, a clot in the
 * lung, a twisted testicle). With no region picked the notice still shows, because the place is unknown rather than
 * safe. Pass the diseases for the chosen sex.
 */
export function emergencyNotice<D extends { regions: readonly RegionId[]; urgency: Urgency }>(
  answer: CourseAnswer & { region: RegionId | null },
  diseases: readonly D[],
): EmergencyNotice<D> | null {
  if (answer.onset !== 'sudden' || answer.level === undefined || answer.level < SUDDEN_SEVERE_LEVEL) return null;
  const area = answer.region === null ? null : AREA_OF_REGION.get(answer.region);
  if (area === undefined) return null;
  const inArea = (r: RegionId) => (area === null ? AREA_OF_REGION.has(r) : AREA_OF_REGION.get(r) === area);
  return { area, diseases: diseases.filter((d) => d.urgency === 'emergency' && d.regions.some(inArea)) };
}
