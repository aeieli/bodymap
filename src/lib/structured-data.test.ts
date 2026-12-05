import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { DEPARTMENT_IDS } from '../domain/departments';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES, LOCALES, localePath } from '../i18n/locales';
import { departmentLanding, examLanding, symptomLanding } from './landing';
import {
  breadcrumbList,
  departmentAbout,
  graph,
  medicalCondition,
  medicalSymptom,
  medicalTest,
  organization,
  SITE,
  vitalAbout,
  webPage,
  webSite,
  type PageFacts,
} from './structured-data';

// The shapes this site emits, written from schema.org's definitions. A builder that drops a required field, emits a
// relative URL, or names a specialty that is not a schema.org MedicalSpecialty fails here.
const MEDICAL_SPECIALTIES = [
  'Cardiovascular', 'Dermatology', 'Emergency', 'Endocrine', 'Gastroenterologic', 'Gynecologic', 'Hematologic', 'Infectious',
  'Musculoskeletal', 'Neurologic', 'Otolaryngologic', 'Physiotherapy', 'PrimaryCare', 'Pulmonary', 'Renal', 'Rheumatologic',
  'Surgical', 'Urologic',
];
const siteUrl = z.string().startsWith(`${SITE}/`);
const HOMES = ENABLED_LOCALES.map((locale) => `${SITE}${localePath(locale, '/')}`) as [string, ...string[]];
const language = z.enum(ENABLED_LOCALES.map((locale) => LOCALES[locale].tag));
const name = z.string().min(1);
const date = z.iso.date();
const specialty = z.string().refine((v) => MEDICAL_SPECIALTIES.some((s) => v === `https://schema.org/${s}`), 'a schema.org MedicalSpecialty');
const typed = (type: string) => z.literal(type);
const refTo = (type: string) => z.strictObject({ '@type': typed(type), name, url: siteUrl });
const conditionRef = refTo('MedicalCondition').extend({ description: name.optional() });

const MedicalCondition = z.strictObject({
  '@type': typed('MedicalCondition'),
  name,
  alternateName: z.array(name),
  url: siteUrl,
  code: z.strictObject({ '@type': typed('MedicalCode'), code: z.string().regex(/^[0-9A-Z]{2}[0-9A-Z.]+$/), codingSystem: typed('ICD-11') }).optional(),
  signOrSymptom: z.array(refTo('MedicalSymptom')).min(1),
  typicalTest: z.array(refTo('MedicalTest')),
  description: name.optional(),
  relevantSpecialty: z.array(specialty).min(1).optional(),
});

const MedicalSymptom = z.strictObject({
  '@type': typed('MedicalSymptom'),
  name,
  alternateName: z.array(name),
  description: name.optional(),
  url: siteUrl,
  associatedAnatomy: z.array(z.strictObject({ '@type': typed('AnatomicalStructure'), name })).min(1).optional(),
  relevantSpecialty: z.array(specialty).min(1).optional(),
});

const MedicalTest = z.strictObject({
  '@type': typed('MedicalTest'),
  name,
  description: name,
  url: siteUrl,
  usedToDiagnose: z.array(conditionRef),
  relevantSpecialty: z.array(specialty).min(1).optional(),
});

const Pain = z.strictObject({ '@type': typed('MedicalSymptom'), name, url: siteUrl, description: name });
const Vital = refTo('MedicalEntity');

const WebPage = z.strictObject({
  '@type': z.enum(['WebPage', 'CollectionPage', 'AboutPage', 'MedicalWebPage']),
  '@id': siteUrl.endsWith('#webpage'),
  url: siteUrl,
  name,
  description: name,
  inLanguage: language,
  isPartOf: z.strictObject({ '@id': siteUrl.endsWith('/#website') }),
  publisher: z.strictObject({ '@id': z.literal(`${SITE}/#organization`) }),
  breadcrumb: z.strictObject({ '@id': siteUrl.endsWith('#breadcrumb') }).optional(),
  dateModified: date.optional(),
  lastReviewed: date.optional(),
  reviewedBy: z.strictObject({ '@type': typed('Person'), name, jobTitle: name }).optional(),
  specialty: specialty.optional(),
  about: z.union([MedicalCondition, MedicalSymptom, MedicalTest, Pain, Vital, z.array(conditionRef).min(1)]).optional(),
  citation: z.array(z.strictObject({ '@type': typed('CreativeWork'), name, url: z.url({ protocol: /^https$/ }) })).min(1).optional(),
}).refine((page) => page['@type'] !== 'MedicalWebPage' || page.about !== undefined, 'MedicalWebPage identifies its subject');

const BreadcrumbList = z.strictObject({
  '@type': typed('BreadcrumbList'),
  '@id': siteUrl.endsWith('#breadcrumb'),
  itemListElement: z
    .array(z.strictObject({ '@type': typed('ListItem'), position: z.number().int().positive(), name, item: siteUrl }))
    .min(2)
    .refine((items) => items.every((item, i) => item.position === i + 1), 'positions count up from 1')
    .refine((items) => (HOMES as readonly string[]).includes(items[0]!.item), 'starts at a home page'),
});

const Organization = z.strictObject({
  '@type': typed('Organization'),
  '@id': z.literal(`${SITE}/#organization`),
  name,
  alternateName: name,
  description: name,
  sameAs: z.tuple([z.literal('https://github.com/aeieli/bodymap')]),
  url: z.literal(`${SITE}/`),
  logo: siteUrl,
  email: z.email(),
  parentOrganization: z.strictObject({ '@type': typed('Organization'), name, url: z.literal('https://safafish.com/') }),
});

const WebSite = z.strictObject({
  '@type': typed('WebSite'),
  '@id': siteUrl.endsWith('/#website'),
  url: z.enum(HOMES),
  name,
  alternateName: Organization.shape.alternateName,
  description: Organization.shape.description,
  sameAs: Organization.shape.sameAs,
  inLanguage: language,
  publisher: z.strictObject({ '@id': z.literal(`${SITE}/#organization`) }),
  potentialAction: z.strictObject({
    '@type': typed('SearchAction'),
    target: z.strictObject({ '@type': typed('EntryPoint'), urlTemplate: siteUrl.endsWith('/find/?q={search_term_string}') }),
    'query-input': z.literal('required name=search_term_string'),
  }),
});

/** A page's whole @graph. */
const Graph = z.strictObject({
  '@context': z.literal('https://schema.org'),
  '@graph': z.array(z.union([WebPage, BreadcrumbList, Organization, WebSite])).min(1),
});

describe.each(ENABLED_LOCALES)('%s structured data', (locale) => {
  const content = loadContent(locale);
  const facts = (path: string): PageFacts => ({ path, locale, title: 'Title', description: 'Description', hasBreadcrumb: true, dateModified: '2026-12-01', review: null });
  const crumbs = (path: string) => breadcrumbList(path, [{ name: 'Up', path: '/symptoms/' }, { name: 'This page', path }], locale);

  it('describes the home page as a searchable WebSite published by the site organization', () => {
    expect(() => Graph.parse(graph([webPage({ ...facts('/'), hasBreadcrumb: false }, { type: 'WebPage' }), webSite(locale), organization(locale)]))).not.toThrow();
  });

  it.each(content.diseases)('describes disease $id as a MedicalWebPage about a MedicalCondition', (disease) => {
    const symptoms = disease.symptoms.map((s) => content.symptoms.find((x) => x.id === s.symptom)!);
    const exams = disease.exams.map((id) => content.exams.find((x) => x.id === id)!);
    const path = `/disease/${disease.id}/`;
    const about = medicalCondition(disease, symptoms, exams, locale);
    Graph.parse(graph([webPage(facts(path), { type: 'MedicalWebPage', about, sources: disease.sources }), crumbs(path)]));
    if (disease.icd11) expect(about.code).toEqual({ '@type': 'MedicalCode', code: disease.icd11, codingSystem: 'ICD-11' });
  });

  it.each(content.symptoms)('describes symptom $id as a MedicalWebPage about a MedicalSymptom', (symptom) => {
    const page = symptomLanding(symptom, content, locale);
    const path = `/symptom/${symptom.id}/`;
    const about = medicalSymptom(symptom, page.departments.map((t) => t.item.id), locale);
    Graph.parse(graph([webPage(facts(path), { type: 'MedicalWebPage', about }), crumbs(path)]));
    expect(about).not.toHaveProperty('possibleTreatment');
  });

  it.each(content.exams)('describes exam $id as a MedicalWebPage about a MedicalTest', (exam) => {
    const page = examLanding(exam, content, locale);
    const path = `/exam/${exam.id}/`;
    const about = medicalTest(exam, page.diseases.map((x) => x.disease), page.departments.map((t) => t.item.id), locale);
    Graph.parse(graph([webPage(facts(path), { type: 'MedicalWebPage', about }), crumbs(path)]));
  });

  it.each(content.painTypes)('describes pain $id as a MedicalWebPage about its pain type', (pain) => {
    const path = `/pain/${pain.id}/`;
    const page = webPage(facts(path), { type: 'MedicalWebPage', sources: pain.sources });
    Graph.parse(graph([page, crumbs(path)]));
    expect(Pain.parse(page.about)).toMatchObject({ name: pain.name, description: pain.definition, url: page.url });
  });

  it.each(content.vitals)('describes vital $id as a MedicalWebPage about its health measure', (vital) => {
    const path = `/vital/${vital.id}/`;
    const page = webPage(facts(path), { type: 'MedicalWebPage', about: vitalAbout(vital, locale), sources: vital.sources });
    Graph.parse(graph([page, crumbs(path)]));
    expect(Vital.parse(page.about)).toMatchObject({ name: vital.name, url: page.url });
  });

  it.each([...DEPARTMENT_IDS])('describes department %s as a MedicalWebPage with its specialty', (id) => {
    const path = `/department/${id}/`;
    const about = departmentAbout(id, departmentLanding(id, content, locale).diseases.map((x) => x.disease), locale);
    Graph.parse(graph([webPage(facts(path), { type: 'MedicalWebPage', ...about }), crumbs(path)]));
  });

  it('adds lastReviewed and reviewedBy only when a clinician reviewed the page', () => {
    const path = '/disease/gout/';
    const disease = content.diseases.find((d) => d.id === 'gout')!;
    const schema = { type: 'MedicalWebPage', ...departmentAbout('rheumatology', [disease], locale) } as const;
    const unreviewed = WebPage.parse(webPage(facts(path), schema));
    expect(unreviewed).not.toHaveProperty('lastReviewed');
    const reviewed = webPage({ ...facts(path), review: { path, name: '王医生', credential: '主治医师', date: '2026-12-20' } }, schema);
    expect(WebPage.parse(reviewed)).toMatchObject({ lastReviewed: '2026-12-20', reviewedBy: { name: '王医生' } });
  });

  it('rejects a breadcrumb that skips the home page', () => {
    const list = BreadcrumbList.parse(crumbs('/symptom/headache/'));
    expect(() => BreadcrumbList.parse({ ...list, itemListElement: list.itemListElement.slice(1) })).toThrow();
  });
});

describe('structured data per language', () => {
  const facts = (locale: 'en' | 'zh'): PageFacts => ({ path: '/pain/colic/', locale, title: 't', description: 'd', hasBreadcrumb: true, dateModified: null, review: null });

  it('puts each language version at its own URL, in its own language, under its own WebSite', () => {
    expect(webPage(facts('en'), { type: 'WebPage' })).toMatchObject({ url: `${SITE}/pain/colic/`, inLanguage: 'en', isPartOf: { '@id': `${SITE}/#website` } });
    expect(webPage(facts('zh'), { type: 'WebPage' })).toMatchObject({ url: `${SITE}/zh/pain/colic/`, inLanguage: 'zh-CN', isPartOf: { '@id': `${SITE}/zh/#website` } });
  });

  it('starts the breadcrumb at the home page of the same language', () => {
    const list = breadcrumbList('/pain/colic/', [{ name: '绞痛', path: '/pain/colic/' }], 'zh');
    expect(list.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE}/zh/` },
      { '@type': 'ListItem', position: 2, name: '绞痛', item: `${SITE}/zh/pain/colic/` },
    ]);
  });
});
