import { describe, expect, it } from 'vitest';
import { finderHref, parseFinderQuery, rankDiseases, type FinderDisease } from './finder';
import { loadContent } from './schema';

const disease = (id: string, zh: string, urgency: FinderDisease['urgency'], regions: FinderDisease['regions'], pain: string[], symptoms: string[]): FinderDisease => ({
  id,
  zh,
  urgency,
  regions,
  pain: pain.map((painType) => ({ painType })),
  symptoms: symptoms.map((symptom) => ({ symptom })),
});

const stone = disease('stone', '肾结石', 'soon', ['flank-r', 'rlq'], ['colic'], ['urine-change', 'nausea-vomiting']);
const appendix = disease('appendix', '阑尾炎', 'emergency', ['periumbilical', 'rlq'], ['migratory-shifting-pain', 'rebound-tenderness'], ['fever', 'nausea-vomiting']);
const ibs = disease('ibs', '肠易激综合征', 'routine', ['rlq', 'llq'], ['colic'], ['diarrhea']);
const migraine = disease('migraine', '偏头痛', 'routine', ['head'], ['throbbing-pain'], ['nausea-vomiting']);
const all = [stone, appendix, ibs, migraine];
const ids = (results: { disease: FinderDisease }[]) => results.map((r) => r.disease.id);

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
    const { diseases } = loadContent();
    const [first] = rankDiseases(diseases, { region: 'rlq', painTypes: ['migratory-shifting-pain', 'rebound-tenderness'], symptoms: [] });
    expect(first?.disease.id).toBe('appendicitis');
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
});
