// The one list of site languages. Routes, <html lang>, hreflang, sitemaps, the language switcher and the suggestion
// bar all derive from it. English is the default and lives at the root; every other language lives under /<code>/.
// Adding a language: set `enabled: true` here, add src/i18n/ui/<code>/ and src/content/i18n/<code>/; the coverage
// tests then name every missing string and content field.
export const LOCALE_CODES = ['en', 'zh', 'fr', 'es', 'de', 'ja', 'ko'] as const;
export type Locale = (typeof LOCALE_CODES)[number];

export interface LocaleInfo {
  code: Locale;
  enabled: boolean;
  /** <html lang> and hreflang. */
  tag: string;
  ogLocale: string;
  /** The language's name in itself, for the switcher. */
  native: string;
  /** The suggestion bar, written in this language: shown to people who prefer it while reading another language. */
  bar: { message: string; link: string; close: string };
  /** Longest everyday pain words, in characters: the finder card lines and the tag. CJK words are shorter. */
  plainMax: { short: number; line: number };
}

export const LOCALES: Readonly<Record<Locale, LocaleInfo>> = {
  en: {
    code: 'en',
    enabled: true,
    tag: 'en',
    ogLocale: 'en_US',
    native: 'English',
    bar: { message: 'This page is available in English.', link: 'View English version', close: 'Close' },
    plainMax: { short: 24, line: 22 },
  },
  zh: {
    code: 'zh',
    enabled: true,
    tag: 'zh-CN',
    ogLocale: 'zh_CN',
    native: '简体中文',
    bar: { message: '此页面提供中文版本。', link: '查看中文版', close: '关闭' },
    plainMax: { short: 6, line: 8 },
  },
  fr: {
    code: 'fr',
    enabled: false,
    tag: 'fr',
    ogLocale: 'fr_FR',
    native: 'Français',
    bar: { message: 'Cette page est disponible en français.', link: 'Voir la version française', close: 'Fermer' },
    plainMax: { short: 26, line: 24 },
  },
  es: {
    code: 'es',
    enabled: false,
    tag: 'es',
    ogLocale: 'es_ES',
    native: 'Español',
    bar: { message: 'Esta página está disponible en español.', link: 'Ver versión en español', close: 'Cerrar' },
    plainMax: { short: 26, line: 24 },
  },
  de: {
    code: 'de',
    enabled: false,
    tag: 'de',
    ogLocale: 'de_DE',
    native: 'Deutsch',
    bar: { message: 'Diese Seite ist auf Deutsch verfügbar.', link: 'Deutsche Version ansehen', close: 'Schließen' },
    plainMax: { short: 26, line: 24 },
  },
  ja: {
    code: 'ja',
    enabled: false,
    tag: 'ja',
    ogLocale: 'ja_JP',
    native: '日本語',
    bar: { message: 'このページは日本語でご覧いただけます。', link: '日本語版を見る', close: '閉じる' },
    plainMax: { short: 8, line: 10 },
  },
  ko: {
    code: 'ko',
    enabled: false,
    tag: 'ko',
    ogLocale: 'ko_KR',
    native: '한국어',
    bar: { message: '이 페이지는 한국어로 볼 수 있습니다.', link: '한국어 버전 보기', close: '닫기' },
    plainMax: { short: 10, line: 12 },
  },
};

export const DEFAULT_LOCALE: Locale = 'en';

export const ENABLED_LOCALES: readonly Locale[] = LOCALE_CODES.filter((code) => LOCALES[code].enabled);

/** The URL prefix for a language: '' for the default, '/zh' for Chinese. */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`;
}

/** A language-neutral path ('/disease/gerd/') in a language: '/zh/disease/gerd/'. */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith('/')) throw new Error(`localePath needs an absolute path, got ${path}`);
  return `${localePrefix(locale)}${path}`;
}

/** The language a site path is in and the path without its language prefix. Unknown prefixes are the default. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const first = /^\/([a-z]{2})(\/.*)?$/.exec(pathname);
  const code = first?.[1] as Locale | undefined;
  if (code && code !== DEFAULT_LOCALE && ENABLED_LOCALES.includes(code)) return { locale: code, path: first![2] ?? '/' };
  return { locale: DEFAULT_LOCALE, path: pathname };
}

export interface Alternate {
  hreflang: string;
  path: string;
}

/** Every language version of a page plus x-default (the default language), for <link rel=alternate> and sitemaps. */
export function alternates(path: string): Alternate[] {
  return [
    ...ENABLED_LOCALES.map((locale) => ({ hreflang: LOCALES[locale].tag, path: localePath(locale, path) })),
    { hreflang: 'x-default', path: localePath(DEFAULT_LOCALE, path) },
  ];
}

/** getStaticPaths entries for the `[...lang]` segment: undefined for the default language, the code otherwise. */
export function langParams(): { params: { lang: string | undefined }; props: { locale: Locale } }[] {
  return ENABLED_LOCALES.map((locale) => ({ params: { lang: locale === DEFAULT_LOCALE ? undefined : locale }, props: { locale } }));
}

/** Expands per-item static paths into one per enabled language. */
export function localizedPaths<P extends Record<string, string>, T extends Record<string, unknown>>(
  items: (locale: Locale) => readonly { params: P; props: T }[],
): { params: P & { lang: string | undefined }; props: T & { locale: Locale } }[] {
  return langParams().flatMap(({ params, props }) =>
    items(props.locale).map((item) => ({ params: { ...item.params, ...params }, props: { ...item.props, ...props } })),
  );
}
