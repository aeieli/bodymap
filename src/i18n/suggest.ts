import { ENABLED_LOCALES, type Locale } from './locales';

// The language suggestion bar, as on safafish.com: never redirect by browser language. When the reader's remembered
// choice, or else their browser's first supported language, differs from the page's language and the page has a version
// in it, offer that version. Clicking the offer remembers that language; closing the bar remembers the page's own.
export const CHOICE_KEY = 'safafish_lang';

/** A browser or hreflang language tag as one of the site's enabled languages. Traditional Chinese is not Simplified. */
export function localeOfTag(tag: string | null | undefined): Locale | null {
  const code = String(tag ?? '').toLowerCase();
  if (/^zh-(tw|hk|mo|hant)/.test(code)) return null;
  const base = code.split('-')[0] as Locale;
  return ENABLED_LOCALES.includes(base) ? base : null;
}

export interface SuggestInput {
  /** The page's language. */
  current: Locale;
  /** The stored choice, if any. */
  stored: string | null;
  /** navigator.languages, most preferred first. */
  browser: readonly string[];
  /** hreflang -> href from the page's <link rel="alternate"> tags. */
  alternates: Readonly<Record<string, string>>;
}

export function suggestion({ current, stored, browser, alternates }: SuggestInput): { locale: Locale; href: string } | null {
  const versions = new Map<Locale, string>();
  for (const [hreflang, href] of Object.entries(alternates)) {
    const locale = localeOfTag(hreflang);
    if (locale && !versions.has(locale)) versions.set(locale, href);
  }
  const wanted = localeOfTag(stored) ?? browser.map(localeOfTag).find((l): l is Locale => l !== null) ?? null;
  if (!wanted || wanted === current) return null;
  const href = versions.get(wanted);
  return href ? { locale: wanted, href } : null;
}
