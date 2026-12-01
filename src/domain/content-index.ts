import { DEPARTMENT_IDS, type DepartmentId } from './departments';
import type { Content } from './schema';
import type { Disease } from './types';

export interface ContentIndex {
  bySymptom: ReadonlyMap<string, readonly Disease[]>;
  byDepartment: ReadonlyMap<DepartmentId, readonly Disease[]>;
  byExam: ReadonlyMap<string, readonly Disease[]>;
  byPainType: ReadonlyMap<string, readonly Disease[]>;
}

// Every registered id is a key, so a lookup of a known id never misses; diseases keep content order.
function group<K extends string>(ids: Iterable<K>, diseases: readonly Disease[], refs: (d: Disease) => readonly K[]) {
  const index = new Map<K, Disease[]>([...ids].map((id) => [id, []]));
  for (const disease of diseases) {
    for (const ref of new Set(refs(disease))) index.get(ref)?.push(disease);
  }
  return index;
}

export function indexContent(content: Content): ContentIndex {
  const { diseases } = content;
  return {
    bySymptom: group(content.symptoms.map((s) => s.id), diseases, (d) => d.symptoms.map((s) => s.symptom)),
    byDepartment: group(DEPARTMENT_IDS, diseases, (d) => d.departments),
    byExam: group(content.exams.map((e) => e.id), diseases, (d) => d.exams),
    byPainType: group(content.painTypes.map((p) => p.id), diseases, (d) => d.pain.map((p) => p.painType)),
  };
}
