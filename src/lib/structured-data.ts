import type { DepartmentId } from '../domain/departments';
import type { Disease, Exam, RegionId, Source, Symptom, Vital } from '../domain/types';
import { loadContent } from '../i18n/content';
import { LOCALES, localePath, type Locale } from '../i18n/locales';
import { ui } from '../i18n/ui';
import { careDetails, hasDetailedCare, routesFor } from './care';
import { aliasName, shortName } from './names';
import type { Review } from './reviews';

// schema.org JSON-LD for every page. Layout assembles one @graph per page: the page node, its BreadcrumbList, and on
// the home page the WebSite and Organization nodes. structured-data.test.ts validates every shape built here.
export const SITE = 'https://bodymap.safafish.com';
export const ORGANIZATION_ID = `${SITE}/#organization`;
/** One WebSite node per language version, each at its own home page. */
export const websiteId = (locale: Locale) => `${SITE}${localePath(locale, '/')}#website`;
export const CONTACT_EMAIL = 'support@safafish.com';

export type JsonLdNode = { '@type': string } & Record<string, unknown>;

export interface Crumb {
  name: string;
  path: string;
}

/** The absolute URL of a language-neutral path in a language. */
export const pageUrl = (path: string, locale: Locale) => `${SITE}${localePath(locale, path)}`;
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

function siteIdentity(locale: Locale) {
  return {
    name: LOCALES[locale].siteName,
    alternateName: `Safafish ${LOCALES[locale].siteName}`,
    description: ui(locale).site.description,
    sameAs: ['https://github.com/aeieli/bodymap'],
  };
}

export function organization(locale: Locale): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    ...siteIdentity(locale),
    url: `${SITE}/`,
    logo: `${SITE}/icon-300.png`,
    email: CONTACT_EMAIL,
    parentOrganization: { '@type': 'Organization', name: 'Safafish', url: 'https://safafish.com/' },
  };
}

export function webSite(locale: Locale): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': websiteId(locale),
    url: pageUrl('/', locale),
    ...siteIdentity(locale),
    inLanguage: LOCALES[locale].tag,
    publisher: ref(ORGANIZATION_ID),
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${pageUrl('/find/', locale)}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function trailFromHome(trail: readonly Crumb[], locale: Locale): readonly Crumb[] {
  return [{ name: ui(locale).site.home, path: '/' }, ...trail];
}

/** The trail after the home page, in language-neutral paths; the list always starts at the home page. */
export function breadcrumbList(path: string, trail: readonly Crumb[], locale: Locale): JsonLdNode {
  const items = trailFromHome(trail, locale);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl(path, locale)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: pageUrl(item.path, locale) })),
  };
}

export type PageType = 'WebPage' | 'CollectionPage' | 'AboutPage' | 'MedicalWebPage';

/** What a page adds to its page node beyond what Layout knows (path, title, description, dates, review). */
export interface PageSchema {
  type: PageType;
  about?: JsonLdNode | readonly JsonLdNode[];
  sources?: readonly Source[];
  specialty?: string;
}

export interface PageFacts {
  /** Language-neutral. */
  path: string;
  locale: Locale;
  title: string;
  description: string;
  hasBreadcrumb: boolean;
  dateModified: string | null;
  review: Review | null;
}

export function webPage(facts: PageFacts, schema: PageSchema): JsonLdNode {
  const { path, locale, title, description, hasBreadcrumb, dateModified, review } = facts;
  const url = pageUrl(path, locale);
  // Pain routes supply their sources through Layout. Resolve the subject from the same localized content.
  const painId = schema.type === 'MedicalWebPage' && !schema.about ? /^\/pain\/([^/]+)\/$/.exec(path)?.[1] : undefined;
  const pain = painId ? loadContent(locale).painTypes.find((item) => item.id === painId) : undefined;
  const about = schema.about ?? (pain ? { '@type': 'MedicalSymptom', name: pain.name, description: pain.definition, url } : undefined);
  return {
    '@type': schema.type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: LOCALES[locale].tag,
    isPartOf: ref(websiteId(locale)),
    publisher: ref(ORGANIZATION_ID),
    ...(hasBreadcrumb ? { breadcrumb: ref(`${url}#breadcrumb`) } : {}),
    ...(dateModified ? { dateModified } : {}),
    // lastReviewed means a clinician checked the page; it appears only once someone has.
    ...(review ? { lastReviewed: review.date, reviewedBy: { '@type': 'Person', name: review.name, jobTitle: review.credential } } : {}),
    ...(schema.specialty ? { specialty: schema.specialty } : {}),
    ...(about ? { about } : {}),
    ...(schema.sources?.length ? { citation: schema.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
  };
}

export function vitalAbout(vital: Vital, locale: Locale): JsonLdNode {
  return { '@type': 'MedicalEntity', name: vital.name, url: pageUrl(`/vital/${vital.id}/`, locale) };
}

const conditionRef = (d: Disease, locale: Locale): JsonLdNode => ({
  '@type': 'MedicalCondition', name: shortName(d.name), url: pageUrl(`/disease/${d.id}/`, locale),
  ...(d.conditionalCare ? { description: careDetails(d, loadContent(locale).care).join(' / ') } : {}),
});
const symptomRef = (s: Symptom, locale: Locale): JsonLdNode => ({ '@type': 'MedicalSymptom', name: s.name, url: pageUrl(`/symptom/${s.id}/`, locale) });
const testRef = (e: Exam, locale: Locale): JsonLdNode => ({ '@type': 'MedicalTest', name: e.name, url: pageUrl(`/exam/${e.id}/`, locale) });

export function medicalCondition(disease: Disease, symptoms: readonly Symptom[], exams: readonly Exam[], locale: Locale): JsonLdNode {
  const name = shortName(disease.name);
  const alternateName = [...new Set([aliasName(disease.name), disease.en].filter((n): n is string => Boolean(n) && n !== name))];
  const specialty = specialties(disease.departments);
  return {
    '@type': 'MedicalCondition',
    name,
    alternateName,
    ...(hasDetailedCare(disease) ? { description: careDetails(disease, loadContent(locale).care).join(disease.conditionalCare ? ' / ' : ' · ') } : {}),
    url: pageUrl(`/disease/${disease.id}/`, locale),
    ...(disease.icd11 ? { code: { '@type': 'MedicalCode', code: disease.icd11, codingSystem: 'ICD-11' } } : {}),
    signOrSymptom: symptoms.map((s) => symptomRef(s, locale)),
    typicalTest: exams.map((e) => testRef(e, locale)),
    ...(specialty.length ? { relevantSpecialty: specialty } : {}),
  };
}

// Regions that are a place on the body; 全身 and 一侧皮肤一条带 are not anatomy anyone would look up.
const ANATOMY_EXCLUDED: ReadonlySet<RegionId> = new Set(['whole-body', 'skin-dermatome']);

export function medicalSymptom(symptom: Symptom, departments: readonly DepartmentId[], locale: Locale, diseases: readonly Disease[] = []): JsonLdNode {
  const anatomy = symptom.regions.filter((r) => !ANATOMY_EXCLUDED.has(r));
  const specialty = specialties(departments);
  return {
    '@type': 'MedicalSymptom',
    name: symptom.name,
    alternateName: [...symptom.aliases],
    ...(diseases.some(hasDetailedCare) ? { description: routesFor(diseases).map((d) => [shortName(d.name), ...careDetails(d, loadContent(locale).care)].join(' · ')).join(' / ') } : {}),
    url: pageUrl(`/symptom/${symptom.id}/`, locale),
    ...(anatomy.length ? { associatedAnatomy: anatomy.map((r) => ({ '@type': 'AnatomicalStructure', name: ui(locale).terms.regions[r] })) } : {}),
    ...(specialty.length ? { relevantSpecialty: specialty } : {}),
  };
}

export function medicalTest(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[], locale: Locale): JsonLdNode {
  const specialty = specialties(departments);
  return {
    '@type': 'MedicalTest',
    name: exam.name,
    description: exam.plain,
    url: pageUrl(`/exam/${exam.id}/`, locale),
    usedToDiagnose: diseases.map((d) => conditionRef(d, locale)),
    ...(specialty.length ? { relevantSpecialty: specialty } : {}),
  };
}

export function departmentAbout(id: DepartmentId, diseases: readonly Disease[], locale: Locale): Pick<PageSchema, 'about' | 'specialty'> {
  const specialty = specialties([id])[0];
  const about = diseases.length ? diseases.map((d) => conditionRef(d, locale)) : {
    '@type': 'MedicalEntity', name: loadContent(locale).care.departmentLabels[id], url: pageUrl(`/department/${id}/`, locale),
  };
  return { about, ...(specialty ? { specialty } : {}) };
}

export function graph(nodes: readonly JsonLdNode[]): Record<string, unknown> {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
