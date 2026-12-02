import { LOCALES, type Locale } from '../i18n/locales';
import { en } from '../i18n/seo/en';
import { ko } from '../i18n/seo/ko';
import type { SeoCopy } from '../i18n/seo/types';
import { zh } from '../i18n/seo/zh';

export { textLength } from '../i18n/seo/text';

const COPY: Partial<Record<Locale, SeoCopy>> = { en, zh, ko };

/** The page-title and description builders for a language. */
export function seo(locale: Locale): SeoCopy {
  const copy = COPY[locale];
  if (!copy) throw new Error(`No SEO copy for ${locale}; add src/i18n/seo/${locale}.ts`);
  return copy;
}

/** The full <title>: the page's own title, then the site name; the home page may be the site name alone. */
export function fullTitle(head: string, locale: Locale): string {
  const site = LOCALES[locale].siteName;
  return head === site ? site : `${head} · ${site}`;
}
