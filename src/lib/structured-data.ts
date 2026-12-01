import type { DepartmentId } from '../domain/departments';
import { regionName } from '../domain/finder-regions';
import type { Disease, Exam, RegionId, Source, Symptom } from '../domain/types';
import { aliasName, shortName } from './names';
import type { Review } from './reviews';
import { SITE_NAME } from './seo';

// schema.org JSON-LD for every page. Layout assembles one @graph per page: the page node, its BreadcrumbList, and on
// the home page the WebSite and Organization nodes. structured-data.test.ts validates every shape built here.
export const SITE = 'https://bodymap.safafish.com';
export const ORGANIZATION_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const CONTACT_EMAIL = 'support@safafish.com';

export type JsonLdNode = { '@type': string } & Record<string, unknown>;

export interface Crumb {
  name: string;
  path: string;
}

const url = (path: string) => `${SITE}${path}`;
const ref = (id: string) => ({ '@id': id });

// Mainland outpatient departments mapped to schema.org's MedicalSpecialty values. 疼痛科 and 眼科 have no matching value
// (Optometric is about prescribing lenses), so they are left out rather than forced onto a wrong one.
export const SPECIALTY: Readonly<Partial<Record<DepartmentId, string>>> = {
  emergency: 'Emergency',
  'fever-clinic': 'Infectious',
  'general-practice': 'PrimaryCare',
  cardiology: 'Cardiovascular',
  respiratory: 'Pulmonary',
  gastroenterology: 'Gastroenterologic',
  neurology: 'Neurologic',
  endocrinology: 'Endocrine',
  nephrology: 'Renal',
  hematology: 'Hematologic',
  rheumatology: 'Rheumatologic',
  'general-surgery': 'Surgical',
  'hepatobiliary-surgery': 'Surgical',
  'vascular-surgery': 'Surgical',
  urology: 'Urologic',
  orthopedics: 'Musculoskeletal',
  'spine-surgery': 'Musculoskeletal',
  rehabilitation: 'Physiotherapy',
  dermatology: 'Dermatology',
  gynecology: 'Gynecologic',
  ent: 'Otolaryngologic',
};

export function specialties(ids: readonly DepartmentId[]): string[] {
  return [...new Set(ids.flatMap((id) => (SPECIALTY[id] ? [`https://schema.org/${SPECIALTY[id]}`] : [])))];
}

export function organization(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: url('/'),
    logo: url('/icon-300.png'),
    email: CONTACT_EMAIL,
    parentOrganization: { '@type': 'Organization', name: 'Safafish', url: 'https://safafish.com/' },
  };
}

export function webSite(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: url('/'),
    name: SITE_NAME,
    inLanguage: 'zh-CN',
    publisher: ref(ORGANIZATION_ID),
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${url('/find/')}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

/** The trail after 首页; the list always starts at the home page. */
export function breadcrumbList(path: string, trail: readonly Crumb[]): JsonLdNode {
  const items = [{ name: '首页', path: '/' }, ...trail];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url(path)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: url(item.path) })),
  };
}

export const PAGE_TYPES = ['WebPage', 'CollectionPage', 'AboutPage', 'MedicalWebPage'] as const;
export type PageType = (typeof PAGE_TYPES)[number];

/** What a page adds to its page node beyond what Layout knows (path, title, description, dates, review). */
export interface PageSchema {
  type: PageType;
  about?: JsonLdNode | readonly JsonLdNode[];
  sources?: readonly Source[];
  specialty?: string;
}

export interface PageFacts {
  path: string;
  title: string;
  description: string;
  hasBreadcrumb: boolean;
  dateModified: string | null;
  review: Review | null;
}

export function webPage(facts: PageFacts, schema: PageSchema): JsonLdNode {
  const { path, title, description, hasBreadcrumb, dateModified, review } = facts;
  return {
    '@type': schema.type,
    '@id': `${url(path)}#webpage`,
    url: url(path),
    name: title,
    description,
    inLanguage: 'zh-CN',
    isPartOf: ref(WEBSITE_ID),
    publisher: ref(ORGANIZATION_ID),
    ...(hasBreadcrumb ? { breadcrumb: ref(`${url(path)}#breadcrumb`) } : {}),
    ...(dateModified ? { dateModified } : {}),
    // lastReviewed means a clinician checked the page; it appears only once someone has.
    ...(review ? { lastReviewed: review.date, reviewedBy: { '@type': 'Person', name: review.name, jobTitle: review.credential } } : {}),
    ...(schema.specialty ? { specialty: schema.specialty } : {}),
    ...(schema.about ? { about: schema.about } : {}),
    ...(schema.sources?.length ? { citation: schema.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
  };
}

const conditionRef = (d: Disease): JsonLdNode => ({ '@type': 'MedicalCondition', name: shortName(d.zh), url: url(`/disease/${d.id}/`) });
const symptomRef = (s: Symptom): JsonLdNode => ({ '@type': 'MedicalSymptom', name: s.zh, url: url(`/symptom/${s.id}/`) });
const testRef = (e: Exam): JsonLdNode => ({ '@type': 'MedicalTest', name: e.zh, url: url(`/exam/${e.id}/`) });

export function medicalCondition(disease: Disease, symptoms: readonly Symptom[], exams: readonly Exam[]): JsonLdNode {
  const alternateName = [aliasName(disease.zh), disease.en].filter((n): n is string => Boolean(n));
  const specialty = specialties(disease.departments);
  return {
    '@type': 'MedicalCondition',
    name: shortName(disease.zh),
    alternateName,
    url: url(`/disease/${disease.id}/`),
    ...(disease.icd11 ? { code: { '@type': 'MedicalCode', code: disease.icd11, codingSystem: 'ICD-11' } } : {}),
    signOrSymptom: symptoms.map(symptomRef),
    typicalTest: exams.map(testRef),
    ...(specialty.length ? { relevantSpecialty: specialty } : {}),
  };
}

// Regions that are a place on the body; 全身 and 一侧皮肤一条带 are not anatomy anyone would look up.
const ANATOMY_EXCLUDED: ReadonlySet<RegionId> = new Set(['whole-body', 'skin-dermatome']);

export function medicalSymptom(symptom: Symptom, departments: readonly DepartmentId[]): JsonLdNode {
  const anatomy = symptom.regions.filter((r) => !ANATOMY_EXCLUDED.has(r));
  const specialty = specialties(departments);
  return {
    '@type': 'MedicalSymptom',
    name: symptom.zh,
    alternateName: [...symptom.aliases],
    url: url(`/symptom/${symptom.id}/`),
    ...(anatomy.length ? { associatedAnatomy: anatomy.map((r) => ({ '@type': 'AnatomicalStructure', name: regionName(r) })) } : {}),
    ...(specialty.length ? { relevantSpecialty: specialty } : {}),
  };
}

export function medicalTest(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): JsonLdNode {
  const specialty = specialties(departments);
  return {
    '@type': 'MedicalTest',
    name: exam.zh,
    description: exam.plain,
    url: url(`/exam/${exam.id}/`),
    usedToDiagnose: diseases.map(conditionRef),
    ...(specialty.length ? { relevantSpecialty: specialty } : {}),
  };
}

export function departmentAbout(id: DepartmentId, diseases: readonly Disease[]): Pick<PageSchema, 'about' | 'specialty'> {
  const specialty = specialties([id])[0];
  return { about: diseases.map(conditionRef), ...(specialty ? { specialty } : {}) };
}

export function graph(nodes: readonly JsonLdNode[]): Record<string, unknown> {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
