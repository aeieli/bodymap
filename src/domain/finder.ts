import { courseFit, isDuration, isOnset, isPainLevel, type CourseAnswer, type CourseFits } from './pain-course';
import { REGION_IDS, URGENCIES, type Disease, type PainCourse, type RegionId } from './types';

/**
 * The part of a disease the finder reads, so the browser bundle can carry a slim copy. Each pain entry keeps its course
 * (severity, onset, duration), and a disease without pain entries keeps its disease-level course, so the level, onset
 * and duration answers can reorder every disease.
 */
export type FinderDisease = Pick<Disease, 'id' | 'name' | 'regions' | 'urgency' | 'sex' | 'course'> & {
  pain: readonly ({ painType: string } & PainCourse)[];
  symptoms: readonly { symptom: string }[];
};

/** Region, pain types and symptoms, plus the optional level, onset and duration answers of CourseAnswer. */
export interface FinderQuery extends CourseAnswer {
  emergencySign?: true;
  region: RegionId | null;
  painTypes: readonly string[];
  symptoms: readonly string[];
}

export interface FinderResult<D extends FinderDisease = FinderDisease> {
  disease: D;
  /** The picked pain types and symptoms this disease has, in the order they were picked. */
  painTypes: string[];
  symptoms: string[];
  matches: number;
  /** How each level, onset and duration answer compares with this disease's pain. */
  course: CourseFits;
  /** The sort key: MATCH_POINTS per match, plus or minus COURSE_POINTS per course match or mismatch. */
  score: number;
}

export const EMPTY_QUERY: FinderQuery = { region: null, painTypes: [], symptoms: [] };

const URGENCY_RANK = new Map(URGENCIES.map((u, i) => [u, i]));
const byName = new Intl.Collator('zh-Hans-CN');

// All three course answers together (3 x 3) move a disease by less than one picked pain type or symptom (10), so the
// typical ranges, which are estimates, reorder diseases but rarely outweigh what someone picked.
export const MATCH_POINTS = 10;
export const COURSE_POINTS = 3;

/** A warning sign or a linked emergency condition takes precedence over the ranked matches. */
export function needsEmergencyAction(query: FinderQuery, diseases: readonly FinderDisease[]): boolean {
  return Boolean(query.emergencySign) || diseases.some((d) =>
    d.urgency === 'emergency' && d.symptoms.some(({ symptom }) => query.symptoms.includes(symptom)));
}

/**
 * The course of the pain entries the picked pain types name, or of all of them when none was picked or none fits; the
 * disease-level course when the disease has no pain entries.
 */
function courseOf(disease: FinderDisease, picked: readonly string[]): readonly PainCourse[] {
  if (disease.pain.length === 0) return disease.course ? [disease.course] : [];
  const named = disease.pain.filter((p) => picked.includes(p.painType));
  return named.length > 0 ? named : disease.pain;
}

/**
 * Diseases for a finder query, best match first. A picked region narrows the list to diseases at that region and
 * keeps every one of them, matched or not; without a region only diseases that match a picked pain type or symptom
 * appear. Level, onset and duration answers never add or remove a disease: they only add points when they fit its
 * typical pain and take points away when they do not (pain-course.ts). The order is the score, then urgency (emergency
 * first), then the Chinese name, so equal scores never shuffle. With no course answers the score is the match count
 * times MATCH_POINTS, the order before course answers existed.
 */
export function rankDiseases<D extends FinderDisease>(diseases: readonly D[], query: FinderQuery): FinderResult<D>[] {
  const { region } = query;
  return diseases
    .filter((disease) => region === null || disease.regions.includes(region))
    .map((disease) => {
      const painTypes = query.painTypes.filter((id) => disease.pain.some((p) => p.painType === id));
      const symptoms = query.symptoms.filter((id) => disease.symptoms.some((s) => s.symptom === id));
      const matches = painTypes.length + symptoms.length;
      const course = courseFit(query, courseOf(disease, query.painTypes), disease.urgency);
      const fits = Object.values(course);
      const net = fits.filter((f) => f === 'match').length - fits.filter((f) => f === 'mismatch').length;
      return { disease, painTypes, symptoms, matches, course, score: matches * MATCH_POINTS + net * COURSE_POINTS };
    })
    .filter((result) => region !== null || result.matches > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        URGENCY_RANK.get(a.disease.urgency)! - URGENCY_RANK.get(b.disease.urgency)! ||
        byName.compare(a.disease.name, b.disease.name),
    );
}

const REGION_SET: ReadonlySet<string> = new Set(REGION_IDS);

function idList(value: string | null, known: ReadonlySet<string>): string[] {
  if (!value) return [];
  return [...new Set(value.split(',').filter((id) => known.has(id)))];
}

/**
 * Reads ?region=&pain=&s=&level=&onset=&dur= from a finder URL, dropping ids the content does not have and answers
 * that are not on their scale. A skipped answer is absent from the result, not null.
 */
export function parseFinderQuery(
  params: URLSearchParams,
  known: { painTypes: ReadonlySet<string>; symptoms: ReadonlySet<string> },
): FinderQuery {
  const region = params.get('region');
  const level = params.get('level');
  const onset = params.get('onset');
  const duration = params.get('dur');
  return {
    ...(params.get('warning') === '1' ? { emergencySign: true as const } : {}),
    region: region !== null && REGION_SET.has(region) ? (region as RegionId) : null,
    painTypes: idList(params.get('pain'), known.painTypes),
    symptoms: idList(params.get('s'), known.symptoms),
    ...(level !== null && /^\d+$/.test(level) && isPainLevel(Number(level)) ? { level: Number(level) } : {}),
    ...(onset !== null && isOnset(onset) ? { onset } : {}),
    ...(duration !== null && isDuration(duration) ? { duration } : {}),
  };
}

/** The finder URL for a query; ids are kebab-case, so the commas stay readable. */
export function finderHref(query: Partial<FinderQuery>): string {
  const parts = [
    query.emergencySign ? 'warning=1' : '',
    query.region ? `region=${query.region}` : '',
    query.painTypes?.length ? `pain=${query.painTypes.join(',')}` : '',
    query.symptoms?.length ? `s=${query.symptoms.join(',')}` : '',
    query.level !== undefined ? `level=${query.level}` : '',
    query.onset ? `onset=${query.onset}` : '',
    query.duration ? `dur=${query.duration}` : '',
  ].filter(Boolean);
  return `/find/${parts.length ? `?${parts.join('&')}` : ''}`;
}

/**
 * The symptoms to offer for a region, most telling first: symptoms that name the region, then other symptoms of the
 * diseases there. Within each, the more of the region's diseases share a symptom, the earlier it comes. Pass the
 * diseases for the chosen sex.
 */
export function symptomsAt(
  region: RegionId,
  symptoms: readonly { id: string; regions: readonly RegionId[] }[],
  diseases: readonly FinderDisease[],
  limit: number,
): string[] {
  const shared = new Map<string, number>();
  for (const disease of diseases) {
    if (!disease.regions.includes(region)) continue;
    for (const { symptom } of disease.symptoms) shared.set(symptom, (shared.get(symptom) ?? 0) + 1);
  }
  // A symptom no listed disease has (经期腹痛 once the male body is chosen) leads nowhere.
  const known = new Set(diseases.flatMap((d) => d.symptoms.map((s) => s.symptom)));
  const named = new Set(symptoms.filter((s) => s.regions.includes(region) && known.has(s.id)).map((s) => s.id));
  const rank = (id: string) => (named.has(id) ? 1000 : 0) + (shared.get(id) ?? 0);
  return symptoms
    .map((s) => s.id)
    .filter((id) => named.has(id) || shared.has(id))
    .sort((a, b) => rank(b) - rank(a))
    .slice(0, limit);
}
