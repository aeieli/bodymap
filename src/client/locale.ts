import { localePath, type Locale } from '../i18n/locales';
import { localeOfTag } from '../i18n/suggest';

/** The language of the page this script runs on, from <html lang>. */
export const pageLocale: Locale = localeOfTag(document.documentElement.lang) ?? 'en';

/** A language-neutral path ('/disease/gerd/') in this page's language. */
export const href = (path: string): string => localePath(pageLocale, path);
