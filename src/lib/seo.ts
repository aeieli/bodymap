import { LOCALES, type Locale } from '../i18n/locales';
import type { Disease } from '../domain/types';
import { loadContent } from '../i18n/content';
import { careDetails, routesFor } from './care';
import { shortName } from './names';
import { descriptionFrom, textLength } from '../i18n/seo/text';
import type { SeoCopy } from '../i18n/seo/types';

export { textLength } from '../i18n/seo/text';

const COPY = import.meta.glob<Partial<Record<Locale, SeoCopy>>>('../i18n/seo/[a-z][a-z].ts', { eager: true });

/** The page-title and description builders for a language. */
export function seo(locale: Locale): SeoCopy {
  const copy = COPY[`../i18n/seo/${locale}.ts`]?.[locale];
  if (!copy) throw new Error(`No SEO copy for ${locale}; export ${locale} from src/i18n/seo/${locale}.ts`);
  // A referral or community first contact needs its own action in the snippet.
  // Keep actions attached to a condition when a symptom or department has several routes.
  const profile = loadContent(locale).care;
  const { min, max } = LOCALES[locale].description;
  const end = ['zh', 'ja'].includes(locale) ? '。' : '.';
  const fitRoute = (leads: string[], details: readonly string[]) => {
    const fits = leads.find((s) => textLength(s) >= min && textLength(s) <= max);
    if (fits) return fits;
    return descriptionFrom(locale, leads, details, [profile.copy.routeHelp]);
  };
  const routeDescription = (diseases: readonly Disease[], subject?: string) => {
    if (!diseases.some((d) => d.care.distinctRoles)) return undefined;
    const first = routesFor(diseases)[0]!;
    const title = [subject, shortName(first.name)].filter(Boolean).join(' · ');
    const steps = first.care.steps.map((s) => s.label).join(' → ');
    return fitRoute([
      [title, ...careDetails(first, profile)].join(' · ') + end,
      [title, first.care.timeframe, steps].join(' · ') + end,
      [title, steps].join(' · ') + end,
    ], first.signs);
  };
  return {
    ...copy,
    vitalDescription: (v) => v.seo?.description ?? copy.vitalDescription(v),
    diseaseDescription: (d, ...args) => routeDescription([d]) ?? copy.diseaseDescription(d, ...args),
    symptomDescription: (s, diseases, deps) => routeDescription(diseases, s.name) ?? copy.symptomDescription(s, diseases, deps),
    departmentDescription: (id, diseases, symptoms, exams) => {
      if (!diseases.length) {
        const name = profile.departmentLabels[id];
        const status = profile.unavailableDepartments.includes(id) ? profile.labels.unavailable : profile.labels.specialties;
        return fitRoute([`${name} · ${status}${end}`, name + end], [profile.copy.directoryIntro]);
      }
      return routeDescription(diseases, profile.departmentLabels[id]) ?? copy.departmentDescription(id, diseases, symptoms, exams);
    },
    examDescription: (e, diseases, deps) => diseases.length ? copy.examDescription(e, diseases, deps) : e.plain,
  };
}

/** The full <title>: the page's own title, then the site name; the home page may be the site name alone. */
export function fullTitle(head: string, locale: Locale): string {
  const site = LOCALES[locale].siteName;
  return head === site ? site : `${head} · ${site}`;
}
