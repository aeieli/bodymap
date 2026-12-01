import { describe, expect, it } from 'vitest';
import { DEPARTMENT_IDS } from './departments';
import { loadContent } from '../i18n/content';
import { REGION_IDS, type Disease } from './types';

const content = loadContent('zh');
const { index } = content;

type Lookup = { name: string; map: ReadonlyMap<string, readonly Disease[]>; ids: readonly string[]; refs: (d: Disease) => readonly string[] };

const lookups: Lookup[] = [
  { name: 'symptom', map: index.bySymptom, ids: content.symptoms.map((s) => s.id), refs: (d) => d.symptoms.map((s) => s.symptom) },
  { name: 'department', map: index.byDepartment, ids: DEPARTMENT_IDS, refs: (d) => d.departments },
  { name: 'exam', map: index.byExam, ids: content.exams.map((e) => e.id), refs: (d) => d.exams },
  { name: 'pain type', map: index.byPainType, ids: content.painTypes.map((p) => p.id), refs: (d) => d.pain.map((p) => p.painType) },
];

describe('loadContent("zh").index', () => {
  it.each(lookups)('keys every registered $name id and nothing else', ({ map, ids }) => {
    expect([...map.keys()].sort()).toEqual([...ids].sort());
  });

  it.each(lookups)('lists a disease under a $name exactly when the disease references it', ({ map, refs }) => {
    for (const [id, diseases] of map) {
      const expected = content.diseases.filter((d) => refs(d).includes(id));
      expect(diseases.map((d) => d.id), id).toEqual(expected.map((d) => d.id));
    }
  });

  it('finds the gallbladder from right-upper-belly pain and from an abdominal ultrasound', () => {
    expect(index.bySymptom.get('ruq-pain')?.map((d) => d.id)).toContain('gallstones-cholecystitis');
    expect(index.byExam.get('abdominal-ultrasound')?.map((d) => d.id)).toContain('gallstones-cholecystitis');
    expect(index.byDepartment.get('hepatobiliary-surgery')?.map((d) => d.id)).toContain('gallstones-cholecystitis');
  });
});

describe('region coverage', () => {
  // A region with one disease turns the finder into a single answer; two at least give something to compare.
  it('gives every region at least two diseases', () => {
    const thin = REGION_IDS.filter((region) => content.diseases.filter((d) => d.regions.includes(region)).length < 2);
    expect(thin).toEqual([]);
  });
});
