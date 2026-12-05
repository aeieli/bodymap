import { describe, expect, it } from 'vitest';
import { finderHref, needsEmergencyAction, MATCH_POINTS, parseFinderQuery, rankDiseases, symptomsAt, type FinderDisease, type FinderQuery } from './finder';
import { PICKABLE_REGIONS } from './region-pick';
import { loadContent } from '../i18n/content';
import { forSex } from './sex';

const disease = (id: string, name: string, urgency: FinderDisease['urgency'], regions: FinderDisease['regions'], pain: string[], symptoms: string[]): FinderDisease => ({
  id,
  name,
  urgency,
  regions,
  // The widest course fits every answer the same way, so these fixtures rank by picks alone.
  pain: pain.map((painType) => ({ painType, severity: { min: 0, max: 10 }, onset: 'gradual', duration: ['minutes', 'hours', 'days', 'weeks', 'months'] })),
  symptoms: symptoms.map((symptom) => ({ symptom })),
});

const stone = disease('stone', '肾结石', 'soon', ['flank-r', 'rlq'], ['colic'], ['urine-change', 'nausea-vomiting']);
const appendix = disease('appendix', '阑尾炎', 'emergency', ['periumbilical', 'rlq'], ['migratory-shifting-pain', 'rebound-tenderness'], ['fever', 'nausea-vomiting']);
const ibs = disease('ibs', '肠易激综合征', 'routine', ['rlq', 'llq'], ['colic'], ['diarrhea']);
const migraine = disease('migraine', '偏头痛', 'routine', ['head'], ['throbbing-pain'], ['nausea-vomiting']);
const all = [stone, appendix, ibs, migraine];
const ids = (results: { disease: FinderDisease }[]) => results.map((r) => r.disease.id);

it('gives the emergency action for a selected symptom or marked sign even with no ranked emergency', () => {
  const query: FinderQuery = { region: 'head', painTypes: [], symptoms: ['fever'], level: 1 };
  expect(rankDiseases(all, query).map((r) => r.disease)).toEqual([migraine]);
  expect(needsEmergencyAction(query, all)).toBe(true);
  expect(needsEmergencyAction({ ...query, symptoms: [] }, all)).toBe(false);
  const marked: FinderQuery = { ...query, symptoms: [], emergencySign: true };
  const saved = parseFinderQuery(new URL(finderHref(marked), 'https://example.org').searchParams, { symptoms: new Set(), painTypes: new Set() });
  expect(needsEmergencyAction(saved, [])).toBe(true);
});

describe('rankDiseases', () => {
  it('narrows to the picked region and keeps its unmatched diseases', () => {
    expect(ids(rankDiseases(all, { region: 'rlq', painTypes: [], symptoms: [] }))).toEqual(['appendix', 'stone', 'ibs']);
  });

  it('puts the disease with more matches first', () => {
    const results = rankDiseases(all, { region: 'rlq', painTypes: ['colic'], symptoms: ['urine-change'] });
    expect(ids(results)).toEqual(['stone', 'ibs', 'appendix']);
    expect(results.map((r) => r.matches)).toEqual([2, 1, 0]);
  });

  it('breaks ties by urgency, emergency first, then by name', () => {
    const results = rankDiseases(all, { region: null, painTypes: [], symptoms: ['nausea-vomiting'] });
    expect(ids(results)).toEqual(['appendix', 'stone', 'migraine']);
    const routineTie = rankDiseases([migraine, ibs], { region: null, painTypes: ['colic', 'throbbing-pain'], symptoms: [] });
    expect(ids(routineTie)).toEqual(['ibs', 'migraine']);
    expect(ids(rankDiseases([ibs, migraine], { region: null, painTypes: ['colic', 'throbbing-pain'], symptoms: [] }))).toEqual(['ibs', 'migraine']);
  });

  it('without a region shows only diseases that match something, and nothing for an empty query', () => {
    expect(ids(rankDiseases(all, { region: null, painTypes: ['colic'], symptoms: [] }))).toEqual(['stone', 'ibs']);
    expect(rankDiseases(all, { region: null, painTypes: [], symptoms: [] })).toEqual([]);
  });

  it('reports what matched in the order it was picked', () => {
    const [first] = rankDiseases(all, { region: 'rlq', painTypes: ['rebound-tenderness', 'migratory-shifting-pain'], symptoms: ['fever'] });
    expect(first).toMatchObject({ painTypes: ['rebound-tenderness', 'migratory-shifting-pain'], symptoms: ['fever'], matches: 3 });
  });

  it('finds appendicitis first for right-lower-belly pain that moved there and hurts more on release', () => {
    const { diseases } = loadContent('zh');
    const [first] = rankDiseases(diseases, { region: 'rlq', painTypes: ['migratory-shifting-pain', 'rebound-tenderness'], symptoms: [] });
    expect(first?.disease.id).toBe('appendicitis');
  });
});

describe('rankDiseases with level, onset and duration', () => {
  const withCourse = (base: FinderDisease, pain: FinderDisease['pain']): FinderDisease => ({ ...base, pain });
  // Two routine back problems at the same region with the same picks, told apart only by how the pain behaves.
  const strain = withCourse(disease('strain', '肌肉劳损', 'routine', ['mid-back'], [], ['upper-back-pain']), [
    { painType: 'aching-pain', severity: { min: 2, max: 6 }, onset: 'hours', duration: ['days', 'weeks'] },
  ]);
  const fracture = withCourse(disease('fracture', '椎体骨折', 'routine', ['mid-back'], [], ['upper-back-pain']), [
    { painType: 'sharp-pain', severity: { min: 6, max: 10 }, onset: 'sudden', duration: ['days', 'weeks', 'months'] },
    { painType: 'aching-pain', severity: { min: 3, max: 6 }, onset: 'gradual', duration: ['months'] },
  ]);
  const dissection = withCourse(disease('dissection', '主动脉夹层', 'emergency', ['mid-back'], [], []), [
    { painType: 'tearing-pain', severity: { min: 7, max: 10 }, onset: 'sudden', duration: ['minutes', 'hours'] },
  ]);
  const back = [strain, fracture, dissection];
  const base = { region: 'mid-back' as const, painTypes: [], symptoms: ['upper-back-pain'] };

  it('moves the disease whose pain fits the answers ahead, and reports what fitted', () => {
    expect(ids(rankDiseases(back, base))).toEqual(['strain', 'fracture', 'dissection']);
    const results = rankDiseases(back, { ...base, level: 8, onset: 'sudden', duration: 'weeks' });
    expect(ids(results)).toEqual(['fracture', 'strain', 'dissection']);
    expect(results[0]).toMatchObject({ matches: 1, course: { level: 'match', onset: 'match', duration: 'match' }, score: 19 });
    expect(results[1]).toMatchObject({ course: { level: 'mismatch', onset: 'mismatch', duration: 'match' }, score: 7 });
  });

  it('never drops a disease for answers that do not fit, with or without a region', () => {
    const answers = { level: 1, onset: 'gradual', duration: 'months' } as const;
    expect(ids(rankDiseases(back, { ...base, ...answers })).sort()).toEqual(ids(rankDiseases(back, base)).sort());
    const noRegion = { ...base, region: null };
    expect(ids(rankDiseases(back, { ...noRegion, ...answers })).sort()).toEqual(ids(rankDiseases(back, noRegion)).sort());
  });

  it('compares with the pain entries of the picked pain types', () => {
    const [sharp] = rankDiseases([fracture], { ...base, painTypes: ['sharp-pain'], onset: 'gradual' });
    const [aching] = rankDiseases([fracture], { ...base, painTypes: ['aching-pain'], onset: 'gradual' });
    expect([sharp?.course.onset, aching?.course.onset]).toEqual(['mismatch', 'match']);
  });

  it('uses the disease-level course when the disease has no pain entries', () => {
    const bleed: FinderDisease = { ...disease('bleed', '蛛网膜下腔出血', 'emergency', ['head'], [], ['headache']), course: { severity: { min: 7, max: 10 }, onset: 'sudden', duration: ['minutes', 'hours'] } };
    const tension: FinderDisease = { ...disease('tension', '紧张型头痛', 'routine', ['head'], [], ['headache']), course: { severity: { min: 1, max: 5 }, onset: 'hours', duration: ['hours', 'days', 'months'] } };
    const query = { region: 'head' as const, painTypes: [], symptoms: ['headache'] };
    expect(ids(rankDiseases([tension, bleed], { ...query, level: 2, onset: 'hours', duration: 'months' }))).toEqual(['tension', 'bleed']);
    const sudden = rankDiseases([tension, bleed], { ...query, level: 9, onset: 'sudden', duration: 'minutes' });
    expect(ids(sudden)).toEqual(['bleed', 'tension']);
    expect(sudden[0]).toMatchObject({ course: { level: 'match', onset: 'match', duration: 'match' } });
  });

  it('ignores the answers for a disease with neither pain entries nor a course', () => {
    const bare: FinderDisease = { ...migraine, pain: [] };
    const [result] = rankDiseases([bare], { region: 'head', painTypes: [], symptoms: [], level: 9, onset: 'sudden', duration: 'hours' });
    expect(result).toMatchObject({ course: { level: null, onset: null, duration: null }, score: 0 });
  });

  it('gives every disease in the content a course to compare with', () => {
    const { diseases } = loadContent('zh');
    const answers = { level: 10, onset: 'gradual', duration: 'weeks' } as const;
    for (const d of diseases) {
      const [result] = rankDiseases([d], { region: d.regions[0]!, painTypes: [], symptoms: [], ...answers });
      const course = d.pain.length > 0 ? d.pain : [d.course!];
      const anyLevel = course.every((c) => c.severity.min === 0 && c.severity.max === 10);
      expect([result!.course.onset, result!.course.duration], d.id).not.toContain(null);
      expect(result!.course.level === null, d.id).toBe(anyLevel);
    }
  });

  it('never lets a low level lower an emergency', () => {
    const { diseases } = loadContent('zh');
    const emergencies = [dissection, ...diseases.filter((d) => d.urgency === 'emergency')];
    for (const level of [0, 1, 2, 3]) {
      for (const d of emergencies) {
        const query = { region: d.regions[0]!, painTypes: d.pain.map((p) => p.painType), symptoms: [] };
        const [skipped] = rankDiseases([d], query);
        const [low] = rankDiseases([d], { ...query, level });
        expect(low!.score, `${d.id} at ${level}`).toBeGreaterThanOrEqual(skipped!.score);
      }
    }
  });

  // The order before level, onset and duration existed: matches, then urgency, then the Chinese name.
  it('gives exactly the earlier results when every course question is skipped', () => {
    const { diseases, symptoms } = loadContent('zh');
    const urgencyRank = { emergency: 0, soon: 1, routine: 2 } as const;
    const collator = new Intl.Collator('zh-Hans-CN');
    const earlier = (query: FinderQuery) =>
      diseases
        .filter((d) => query.region === null || d.regions.includes(query.region))
        .map((d) => ({
          id: d.id,
          matches: query.painTypes.filter((p) => d.pain.some((x) => x.painType === p)).length + query.symptoms.filter((x) => d.symptoms.some((s) => s.symptom === x)).length,
          d,
        }))
        .filter((r) => query.region !== null || r.matches > 0)
        .sort((a, b) => b.matches - a.matches || urgencyRank[a.d.urgency] - urgencyRank[b.d.urgency] || collator.compare(a.d.name, b.d.name))
        .map((r) => [r.id, r.matches]);
    const queries: FinderQuery[] = [
      ...PICKABLE_REGIONS.map((region) => ({ region, painTypes: [], symptoms: [] })),
      ...PICKABLE_REGIONS.map((region) => ({ region, painTypes: ['sharp-pain', 'aching-pain'], symptoms: symptoms.filter((s) => s.regions.includes(region)).map((s) => s.id) })),
      { region: null, painTypes: ['colic', 'burning-pain'], symptoms: ['fever', 'nausea-vomiting'] },
    ];
    for (const query of queries) {
      const now = rankDiseases(diseases, query);
      expect(now.map((r) => [r.disease.id, r.matches]), JSON.stringify(query)).toEqual(earlier(query));
      expect(now.every((r) => r.score === r.matches * MATCH_POINTS)).toBe(true);
    }
  });
});

describe('finder URL', () => {
  const known = { painTypes: new Set(['colic', 'burning-pain']), symptoms: new Set(['fever']) };

  it('keeps known ids once and drops unknown regions and ids', () => {
    const query = parseFinderQuery(new URLSearchParams('region=tail&pain=colic,made-up,colic&s=fever,x'), known);
    expect(query).toEqual({ region: null, painTypes: ['colic'], symptoms: ['fever'] });
  });

  it('round-trips a query through its href', () => {
    const query = { region: 'rlq' as const, painTypes: ['colic', 'burning-pain'], symptoms: ['fever'] };
    const href = finderHref(query);
    expect(href).toBe('/find/?region=rlq&pain=colic,burning-pain&s=fever');
    expect(parseFinderQuery(new URL(href, 'https://x').searchParams, known)).toEqual(query);
    expect(finderHref({})).toBe('/find/');
  });

  it('round-trips the level, onset and duration answers, including a level of 0', () => {
    const query = { region: 'chest-center' as const, painTypes: [], symptoms: [], level: 0, onset: 'sudden' as const, duration: 'hours' as const };
    const href = finderHref(query);
    expect(href).toBe('/find/?region=chest-center&level=0&onset=sudden&dur=hours');
    expect(parseFinderQuery(new URL(href, 'https://x').searchParams, known)).toEqual(query);
  });

  it('drops answers that are not on their scale', () => {
    for (const bad of ['level=11', 'level=-1', 'level=4.5', 'level=x', 'onset=soon', 'dur=years']) {
      expect(parseFinderQuery(new URLSearchParams(bad), known), bad).toEqual({ region: null, painTypes: [], symptoms: [] });
    }
  });
});

describe('symptomsAt', () => {
  const { symptoms, diseases } = loadContent('zh');

  it('offers the symptoms that name the region first, then those its diseases share', () => {
    const offered = symptomsAt('rlq', symptoms, diseases, 8);
    expect(offered[0]).toBe('rlq-pain');
    expect(offered.length).toBe(8);
    const named = new Set(symptoms.filter((s) => s.regions.includes('rlq')).map((s) => s.id));
    const firstOther = offered.findIndex((id) => !named.has(id));
    expect(firstOther === -1 || offered.slice(firstOther).every((id) => !named.has(id))).toBe(true);
  });

  it('only offers symptoms that belong to the region or to a disease there', () => {
    const at = new Set(diseases.filter((d) => d.regions.includes('lower-back')).flatMap((d) => d.symptoms.map((s) => s.symptom)));
    for (const id of symptomsAt('lower-back', symptoms, diseases, 20)) {
      const named = symptoms.find((s) => s.id === id)!.regions.includes('lower-back');
      expect(named || at.has(id), id).toBe(true);
    }
  });

  it('leaves out symptoms only the other sex has', () => {
    const female = symptomsAt('lower-back', symptoms, forSex(diseases, 'female'), 20);
    const male = symptomsAt('lower-back', symptoms, forSex(diseases, 'male'), 20);
    const femaleOnly = female.filter((id) => !male.includes(id));
    expect(femaleOnly.length).toBeGreaterThan(0);
    for (const id of femaleOnly) {
      expect(forSex(diseases, 'male').some((d) => d.symptoms.some((s) => s.symptom === id))).toBe(false);
    }
  });
});
