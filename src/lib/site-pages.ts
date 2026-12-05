import { DEPARTMENT_IDS } from '../domain/departments';
import { localePath, type Locale } from '../i18n/locales';
import type { Content } from '../domain/schema';
import type { ContentIndex } from '../domain/content-index';
import type { Disease } from '../domain/types';
import { REVIEWS } from './reviews';
import { hasDetailedCare } from './care';

// Every public page of one language, in the sitemap section it belongs to. The sitemaps, lastmod stamping and
// check:pages all read this list, and check:pages fails when a built page is missing from it or a listed page was not
// built. `path` is the page's own URL path; `neutral` is the same page without the language prefix.
export const SITEMAP_SECTIONS = ['pages', 'diseases', 'symptoms', 'departments', 'exams', 'pain', 'vitals'] as const;
export type SitemapSection = (typeof SITEMAP_SECTIONS)[number];

export interface SitePage {
  path: string;
  neutral: string;
  section: SitemapSection;
  /** The content this page renders. Its fingerprint decides lastmod; pages without one carry no lastmod. */
  source?: unknown;
}

const STATIC_PATHS = ['/', '/find/', '/diseases/', '/symptoms/', '/departments/', '/exams/', '/pain/', '/vitals/', '/credits/', '/about/'];

export function sitePages(content: Content & { index: ContentIndex }, locale: Locale): SitePage[] {
  const { diseases, symptoms, exams, painTypes, vitals, index, care } = content;
  const pick = <T extends { id: string }>(list: readonly T[], ids: readonly string[]) => list.filter((item) => ids.includes(item.id));
  const at = (neutral: string) => ({ neutral, path: localePath(locale, neutral) });
  const page = (section: SitemapSection, neutral: string, source: unknown): SitePage => {
    const { path } = at(neutral);
    return { path, neutral, section, source: { source, reviewer: REVIEWS.get(path) ?? null } };
  };
  const related = (list: readonly Disease[] | undefined) => list ?? [];

  return [
    ...STATIC_PATHS.map((neutral): SitePage => ({ ...at(neutral), section: 'pages' })),
    ...diseases.map((d) =>
      page('diseases', `/disease/${d.id}/`, {
        country: content.care.country,
        guidance: content.care.guidance,
        ...(hasDetailedCare(d) ? { routeLabels: care.labels } : {}),
        disease: d,
        symptoms: pick(symptoms, d.symptoms.map((s) => s.symptom)),
        exams: pick(exams, d.exams),
        pain: pick(painTypes, d.pain.map((p) => p.painType)),
        vitals: pick(vitals, d.vitals),
      }),
    ),
    ...symptoms.map((s) => {
      const linked = related(index.bySymptom.get(s.id));
      // The page names pain types in its feeling groups and pain chips.
      const shown = pick(painTypes, [...(s.painTypes ?? []), ...linked.flatMap((d) => d.pain.map((p) => p.painType))]);
      return page('symptoms', `/symptom/${s.id}/`, { symptom: s, diseases: linked, painTypes: shown, ...(linked.some(hasDetailedCare) ? { routeLabels: care.labels } : {}) });
    }),
    ...DEPARTMENT_IDS.map((id) => {
      const linked = related(index.byDepartment.get(id));
      const unavailable = care.unavailableDepartments.includes(id);
      return page('departments', `/department/${id}/`, {
        name: care.departmentLabels[id], unavailable, diseases: linked,
        ...(!linked.length ? { directoryIntro: care.copy.directoryIntro } : {}),
        ...(!linked.length || linked.some(hasDetailedCare) ? { routeLabels: care.labels, routeHelp: care.copy.routeHelp } : {}),
      });
    }),
    ...exams.map((e) => page('exams', `/exam/${e.id}/`, { exam: e, diseases: related(index.byExam.get(e.id)) })),
    ...painTypes.map((p) => page('pain', `/pain/${p.id}/`, { painType: p, diseases: related(index.byPainType.get(p.id)) })),
    ...vitals.map((v) => page('vitals', `/vital/${v.id}/`, { country: content.care.country, guidance: content.care.guidance, vital: v, diseases: diseases.filter((d) => d.vitals.includes(v.id)) })),
  ];
}
