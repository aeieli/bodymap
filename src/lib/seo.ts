import { LOCALES, type Locale } from '../i18n/locales';
import type { SeoCopy } from '../i18n/seo/types';

export { textLength } from '../i18n/seo/text';

const COPY = import.meta.glob<Partial<Record<Locale, SeoCopy>>>('../i18n/seo/[a-z][a-z].ts', { eager: true });

/** The page-title and description builders for a language. */
export function seo(locale: Locale): SeoCopy {
  const copy = COPY[`../i18n/seo/${locale}.ts`]?.[locale];
  if (!copy) throw new Error(`No SEO copy for ${locale}; export ${locale} from src/i18n/seo/${locale}.ts`);
  return copy;
}

/** The full <title>: the page's own title, then the site name; the home page may be the site name alone. */
export function fullTitle(head: string, locale: Locale): string {
  const site = LOCALES[locale].siteName;
  return head === site ? site : `${head} · ${site}`;
}
