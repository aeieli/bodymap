import { careDetails } from './care';
import type { ContentIndex } from '../domain/content-index';
import { DEPARTMENT_IDS, type DepartmentId } from '../domain/departments';
import type { Content } from '../domain/schema';
import { LOCALES, type Locale } from '../i18n/locales';
import { feltRegions } from '../domain/pattern-regions';
import { URGENCIES, type Disease, type Exam, type PainType, type Symptom } from '../domain/types';

// What the symptom, department and exam landing pages show, derived from the diseases that reference each one.

export interface Tally<T> {
  item: T;
  /** How many of the page's diseases reference it. */
  count: number;
}

/** A warning sign as one or more diseases word it, listed once with every disease that lists it. */
export interface Attributed {
  text: string;
  diseases: readonly Disease[];
}

type Indexed = Pick<Content, 'care' | 'symptoms' | 'exams' | 'diseases' | 'painTypes'> & { index: ContentIndex };

const URGENCY_RANK = new Map(URGENCIES.map((u, i) => [u, i]));

/** Emergency first, then soon, then routine; equal urgency by name in the page's language, so the order never shuffles. */
export function byUrgency(diseases: readonly Disease[], locale: Locale): Disease[] {
  const byName = new Intl.Collator(LOCALES[locale].tag);
  return [...diseases].sort((a, b) => URGENCY_RANK.get(a.urgency)! - URGENCY_RANK.get(b.urgency)! || byName.compare(a.name, b.name));
}

/** Counts each referenced item across the diseases, most first; ties keep the order of `items`. */
export function tally<T extends { id: string }>(diseases: readonly Disease[], refs: (d: Disease) => readonly string[], items: readonly T[], skip?: string): Tally<T>[] {
  const counts = new Map<string, number>();
  for (const disease of diseases) {
    for (const id of new Set(refs(disease))) if (id !== skip) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return items
    .filter((item) => counts.has(item.id))
    .map((item) => ({ item, count: counts.get(item.id)! }))
    .sort((a, b) => b.count - a.count);
}

export function mergeSigns(diseases: readonly Disease[], pick: (d: Disease) => readonly string[]): Attributed[] {
  const merged = new Map<string, Disease[]>();
  for (const disease of diseases) {
    for (const text of pick(disease)) merged.set(text, [...(merged.get(text) ?? []), disease]);
  }
  return [...merged].map(([text, list]) => ({ text, diseases: list }));
}

/**
 * When to see a doctor. A page about diseases merges their warning signs; a page the site has no disease for (some pain
 * terms) gives the general signs that hold for any pain.
 */
export type DoctorAdvice = { kind: 'diseases'; emergency: Attributed[]; soon: Attributed[] } | { kind: 'general' };

export function doctorAdvice(diseases: readonly Disease[]): DoctorAdvice {
  if (diseases.length === 0) return { kind: 'general' };
  return { kind: 'diseases', emergency: mergeSigns(diseases, (d) => d.redFlags), soon: mergeSigns(diseases, (d) => d.seeDoctorSoon) };
}

/** The diseases on a symptom page whose pain at that place feels a given way. */
export interface FeelingGroup {
  painType: PainType;
  diseases: Disease[];
}

/**
 * A pain symptom's diseases grouped by how their pain feels where the symptom is, from the pain each disease record
 * gives. Groups whose first disease is more urgent come first, then larger groups. Empty unless it separates causes:
 * at least two feelings and at least two diseases.
 */
export function byFeeling(symptom: Symptom, diseases: readonly Disease[], painTypes: readonly PainType[]): FeelingGroup[] {
  if (symptom.group !== 'pain') return [];
  const here = new Set(symptom.regions);
  const groups = new Map<string, Disease[]>();
  for (const disease of diseases) {
    for (const { painType, pattern } of disease.pain) {
      if (!feltRegions(pattern).some((r) => here.has(r))) continue;
      const list = groups.get(painType) ?? [];
      if (!list.includes(disease)) groups.set(painType, [...list, disease]);
    }
  }
  const diseaseCount = new Set([...groups.values()].flat()).size;
  if (groups.size < 2 || diseaseCount < 2) return [];
  const rank = (list: readonly Disease[]) => diseases.indexOf(list[0]!);
  return painTypes
    .filter((p) => groups.has(p.id))
    .map((painType) => ({ painType, diseases: groups.get(painType.id)! }))
    .sort((a, b) => rank(a.diseases) - rank(b.diseases) || b.diseases.length - a.diseases.length);
}

export interface Department {
  id: DepartmentId;
}
const DEPARTMENTS: readonly Department[] = DEPARTMENT_IDS.map((id) => ({ id }));

export interface SymptomLanding {
  diseases: Disease[];
  departments: Tally<Department>[];
  exams: Tally<Exam>[];
  emergency: Attributed[];
  soon: Attributed[];
  /** Other symptoms these diseases list, most shared first. */
  nearby: Tally<Symptom>[];
  feelings: FeelingGroup[];
}

export function symptomLanding(symptom: Symptom, content: Indexed, locale: Locale): SymptomLanding {
  const diseases = byUrgency(content.index.bySymptom.get(symptom.id) ?? [], locale);
  // The symptom's own signs come first: they name causes the site has no condition for, so no disease is credited.
  const ownSigns = (symptom.safety?.redFlags ?? []).map((text) => ({ text, diseases: [] }));
  return {
    diseases,
    departments: tally(diseases, (d) => d.departments, DEPARTMENTS),
    exams: tally(diseases, (d) => d.exams, content.exams),
    emergency: [...ownSigns, ...mergeSigns(diseases, (d) => d.redFlags)],
    soon: mergeSigns(diseases, (d) => d.seeDoctorSoon),
    nearby: tally(diseases, (d) => d.symptoms.map((s) => s.symptom), content.symptoms, symptom.id),
    feelings: byFeeling(symptom, diseases, content.painTypes),
  };
}

/** Why a disease lists this symptom, in the disease's own words; the symptom's name when it gave none. */
export function symptomNote(disease: Disease, symptomId: string): string | null {
  return disease.symptoms.find((s) => s.symptom === symptomId)?.note ?? null;
}

// Where a department sits in a disease's list of departments to try. Disease.departments puts 急诊 first exactly when
// the disease is an emergency, and lists 急诊 later when only a severe episode needs it.
export type DepartmentRole = 'first' | 'after-emergency' | 'alternative' | 'when-severe';

export function departmentRole(disease: Disease, id: DepartmentId): DepartmentRole {
  const i = disease.departments.indexOf(id);
  if (disease.care.steps[0]?.department === id) return 'first';
  if (id === 'emergency') return 'when-severe';
  if (i === 1 && disease.urgency === 'emergency') return 'after-emergency';
  return 'alternative';
}

export interface DepartmentLanding {
  diseases: { disease: Disease; role: DepartmentRole; routeDetails?: string[] }[];
  symptoms: Tally<Symptom>[];
  exams: Tally<Exam>[];
  emergency: Attributed[];
  /** Other departments the same diseases list. */
  alongside: Tally<Department>[];
}

export function departmentLanding(id: DepartmentId, content: Indexed, locale: Locale): DepartmentLanding {
  const diseases = byUrgency(content.index.byDepartment.get(id) ?? [], locale);
  return {
    diseases: diseases.map((disease) => ({
      disease,
      role: departmentRole(disease, id),
      routeDetails: disease.care.distinctRoles ? careDetails(disease, content.care) : undefined,
    })),
    symptoms: tally(diseases, (d) => d.symptoms.map((s) => s.symptom), content.symptoms),
    exams: tally(diseases, (d) => d.exams, content.exams),
    emergency: mergeSigns(diseases, (d) => d.redFlags),
    alongside: tally(diseases, (d) => d.departments, DEPARTMENTS, id),
  };
}

export interface ExamLanding {
  /** `first` when the disease lists this exam as the usual first one. */
  diseases: { disease: Disease; first: boolean }[];
  symptoms: Tally<Symptom>[];
  departments: Tally<Department>[];
  /** Other exams the same diseases list. */
  alongside: Tally<Exam>[];
  doctor: DoctorAdvice;
}

export function examLanding(exam: Exam, content: Indexed, locale: Locale): ExamLanding {
  const diseases = byUrgency(content.index.byExam.get(exam.id) ?? [], locale);
  return {
    diseases: diseases.map((disease) => ({ disease, first: disease.exams[0] === exam.id })),
    symptoms: tally(diseases, (d) => d.symptoms.map((s) => s.symptom), content.symptoms),
    departments: tally(diseases, (d) => d.departments, DEPARTMENTS),
    alongside: tally(diseases, (d) => d.exams, content.exams, exam.id),
    doctor: doctorAdvice(diseases),
  };
}
