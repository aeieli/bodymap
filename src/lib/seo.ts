import { LOCALES, type Locale } from '../i18n/locales';
import { fill } from '../i18n/format';
import { ui } from '../i18n/ui';
import { loadContent } from '../i18n/content';
import { shortName } from './names';
import { descriptionFrom, textLength } from '../i18n/seo/text';
import type { SeoCopy } from '../i18n/seo/types';

export { textLength } from '../i18n/seo/text';

const COPY = import.meta.glob<Partial<Record<Locale, SeoCopy>>>('../i18n/seo/[a-z][a-z].ts', { eager: true });

/** The page-title and description builders for a language. */
export function seo(locale: Locale): SeoCopy {
  const copy = COPY[`../i18n/seo/${locale}.ts`]?.[locale];
  if (!copy) throw new Error(`No SEO copy for ${locale}; export ${locale} from src/i18n/seo/${locale}.ts`);
  return {
    ...copy,
    diseaseDescription: (disease, symptoms, exams, pains) => {
      const description = copy.diseaseDescription(disease, symptoms, exams, pains);
      const { conditionalCare } = disease;
      if (!conditionalCare) return description;
      const { care } = loadContent(locale);
      const name = shortName(disease.name);
      const summaries = [false, true].map((compact) => conditionalCare.map(({ condition, care: route }) => {
        const step = route.steps[0]!;
        const contact = compact && step.department ? care.departmentLabels[step.department] : step.label;
        return `${condition} · ${contact}`;
      }).join(' / '));
      const { description: { min, max }, sentenceSeparator } = LOCALES[locale];
      const end = sentenceSeparator ? '.' : '。';
      const sentence = (text: string) => /\p{Sentence_Terminal}$/u.test(text) ? text : text + end;
      const leads = summaries.flatMap((routes) => [sentence(`${name} · ${routes}`), sentence(routes)]);
      return leads.find((lead) => textLength(lead) >= min && textLength(lead) <= max)
        ?? descriptionFrom(locale, [...leads, description], [sentence(ui(locale).disease.hospital)]);
    },
    vitalDescription: (v) => v.seo?.description ?? copy.vitalDescription(v),
    // A department the country has no outpatient service for lists no conditions; say so and point to where care starts.
    departmentDescription: (id, diseases, symptoms, exams) => {
      if (diseases.length) return copy.departmentDescription(id, diseases, symptoms, exams);
      const { care } = loadContent(locale);
      const end = LOCALES[locale].sentenceSeparator ? '.' : '。';
      const lead = care.unavailableDepartments.includes(id)
        ? `${care.departmentLabels[id]}: ${care.labels.unavailable}${end}`
        : fill(ui(locale).landing.department.noConditions, { department: care.departmentLabels[id] });
      const sentences = [care.copy.directoryIntro, care.copy.routeHelp].flatMap((text) => text.split(/(?<=[.。!?！？])\s*/).filter(Boolean));
      return descriptionFrom(locale, [lead], ...sentences.map((sentence) => [sentence]));
    },
  };
}

/** The full <title>: the page's own title, then the site name; the home page may be the site name alone. */
export function fullTitle(head: string, locale: Locale): string {
  const site = LOCALES[locale].siteName;
  return head === site ? site : `${head} · ${site}`;
}
