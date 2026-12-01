import { REGION_IDS, URGENCIES, type Disease, type RegionId } from './types';

/** The part of a disease the finder reads, so the browser bundle can carry a slim copy. */
export type FinderDisease = Pick<Disease, 'id' | 'name' | 'regions' | 'urgency' | 'sex'> & {
  pain: readonly { painType: string }[];
  symptoms: readonly { symptom: string }[];
};

export interface FinderQuery {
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
}

export const EMPTY_QUERY: FinderQuery = { region: null, painTypes: [], symptoms: [] };

const URGENCY_RANK = new Map(URGENCIES.map((u, i) => [u, i]));
const byName = new Intl.Collator('zh-Hans-CN');

/**
 * Diseases for a finder query, best match first. A picked region narrows the list to diseases at that region and
 * keeps every one of them, matched or not; without a region only diseases that match a picked pain type or symptom
 * appear. The order is the number of matches, then urgency (emergency first), then the Chinese name, so equal
 * matches never shuffle.
 */
export function rankDiseases<D extends FinderDisease>(diseases: readonly D[], query: FinderQuery): FinderResult<D>[] {
  const { region } = query;
  return diseases
    .filter((disease) => region === null || disease.regions.includes(region))
    .map((disease) => {
      const painTypes = query.painTypes.filter((id) => disease.pain.some((p) => p.painType === id));
      const symptoms = query.symptoms.filter((id) => disease.symptoms.some((s) => s.symptom === id));
      return { disease, painTypes, symptoms, matches: painTypes.length + symptoms.length };
    })
    .filter((result) => region !== null || result.matches > 0)
    .sort(
      (a, b) =>
        b.matches - a.matches ||
        URGENCY_RANK.get(a.disease.urgency)! - URGENCY_RANK.get(b.disease.urgency)! ||
        byName.compare(a.disease.name, b.disease.name),
    );
}

const REGION_SET: ReadonlySet<string> = new Set(REGION_IDS);

function idList(value: string | null, known: ReadonlySet<string>): string[] {
  if (!value) return [];
  return [...new Set(value.split(',').filter((id) => known.has(id)))];
}

/** Reads ?region=&pain=&s= from a finder URL, dropping ids the content does not have. */
export function parseFinderQuery(
  params: URLSearchParams,
  known: { painTypes: ReadonlySet<string>; symptoms: ReadonlySet<string> },
): FinderQuery {
  const region = params.get('region');
  return {
    region: region !== null && REGION_SET.has(region) ? (region as RegionId) : null,
    painTypes: idList(params.get('pain'), known.painTypes),
    symptoms: idList(params.get('s'), known.symptoms),
  };
}

/** The finder URL for a query; ids are kebab-case, so the commas stay readable. */
export function finderHref(query: Partial<FinderQuery>): string {
  const parts = [
    query.region ? `region=${query.region}` : '',
    query.painTypes?.length ? `pain=${query.painTypes.join(',')}` : '',
    query.symptoms?.length ? `s=${query.symptoms.join(',')}` : '',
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
