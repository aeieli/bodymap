// The one list of site languages. Routes, <html lang>, hreflang, sitemaps, the language switcher and the suggestion
// bar all derive from it. English is the default and lives at the root; every other language lives under /<code>/.
// Adding a language: set `enabled: true` here, add src/i18n/ui/<code>/ and src/content/i18n/<code>/; the coverage
// tests then name every missing string and content field.
export const LOCALE_CODES = ['en', 'zh', 'fr', 'es', 'de', 'ja', 'ko'] as const;
export type Locale = (typeof LOCALE_CODES)[number];

interface LocalePresentation {
  /** Text between complete SEO description sentences. */
  sentenceSeparator: '' | ' ';
  /** Show the English medical name next to the localized name on detail pages. */
  showEnglishMedicalName: boolean;
  /** Typography and label casing for share cards. */
  og: {
    fontFamily: string;
    titleLayout: 'segmented' | 'balanced';
    lowercaseLabels?: boolean;
    keepWords?: boolean;
    hyphenate?: boolean;
  };
}

export interface LocaleInfo extends LocalePresentation {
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
  /** The site's name in this language, the fixed suffix of every title. */
  siteName: string;
  /** Search-result limits in characters: the title before the site name, and the description. */
  titleMax: number;
  description: { min: number; max: number };
  /** Link texts that say nothing about where they go; check:pages rejects them. */
  genericLinks: readonly string[];
}

const BASE_LOCALES: Readonly<Record<Locale, Omit<LocaleInfo, keyof LocalePresentation>>> = {
  en: {
    code: 'en',
    enabled: true,
    tag: 'en',
    ogLocale: 'en_US',
    native: 'English',
    bar: { message: 'This page is available in English.', link: 'View English version', close: 'Close' },
    plainMax: { short: 24, line: 22 },
    siteName: 'BodyMap',
    titleMax: 60,
    description: { min: 110, max: 160 },
    genericLinks: ['Click here', 'Here', 'More', 'Read more', 'Learn more', 'Details', 'View', 'See more', 'This condition'],
  },
  zh: {
    code: 'zh',
    enabled: true,
    tag: 'zh-CN',
    ogLocale: 'zh_CN',
    native: '简体中文',
    bar: { message: '此页面提供中文版本。', link: '查看中文版', close: '关闭' },
    plainMax: { short: 6, line: 8 },
    siteName: '身体信号图鉴',
    titleMax: 30,
    description: { min: 70, max: 120 },
    genericLinks: ['看这个病', '查看', '更多', '点击这里', '这里', '详情', '查看来源'],
  },
  fr: {
    code: 'fr',
    enabled: false,
    tag: 'fr',
    ogLocale: 'fr_FR',
    native: 'Français',
    bar: { message: 'Cette page est disponible en français.', link: 'Voir la version française', close: 'Fermer' },
    plainMax: { short: 26, line: 24 },
    siteName: 'BodyMap',
    titleMax: 60,
    description: { min: 110, max: 160 },
    genericLinks: ['Cliquez ici', 'Ici', 'Plus', 'En savoir plus', 'Détails'],
  },
  es: {
    code: 'es',
    enabled: false,
    tag: 'es',
    ogLocale: 'es_ES',
    native: 'Español',
    bar: { message: 'Esta página está disponible en español.', link: 'Ver versión en español', close: 'Cerrar' },
    plainMax: { short: 26, line: 24 },
    siteName: 'BodyMap',
    titleMax: 60,
    description: { min: 110, max: 160 },
    genericLinks: ['Haz clic aquí', 'Aquí', 'Más', 'Leer más', 'Detalles'],
  },
  de: {
    code: 'de',
    enabled: false,
    tag: 'de',
    ogLocale: 'de_DE',
    native: 'Deutsch',
    bar: { message: 'Diese Seite ist auf Deutsch verfügbar.', link: 'Deutsche Version ansehen', close: 'Schließen' },
    plainMax: { short: 26, line: 24 },
    siteName: 'BodyMap',
    titleMax: 60,
    description: { min: 110, max: 160 },
    genericLinks: ['Hier klicken', 'Hier', 'Mehr', 'Weiterlesen', 'Details'],
  },
  ja: {
    code: 'ja',
    enabled: false,
    tag: 'ja',
    ogLocale: 'ja_JP',
    native: '日本語',
    bar: { message: 'このページは日本語でご覧いただけます。', link: '日本語版を見る', close: '閉じる' },
    plainMax: { short: 8, line: 10 },
    siteName: 'BodyMap',
    titleMax: 30,
    description: { min: 70, max: 120 },
    genericLinks: ['こちら', 'ここ', '詳細', 'もっと見る'],
  },
  ko: {
    code: 'ko',
    enabled: false,
    tag: 'ko',
    ogLocale: 'ko_KR',
    native: '한국어',
    bar: { message: '이 페이지는 한국어로 볼 수 있습니다.', link: '한국어 버전 보기', close: '닫기' },
    plainMax: { short: 10, line: 12 },
    siteName: 'BodyMap',
    titleMax: 30,
    description: { min: 70, max: 120 },
    genericLinks: ['여기', '더 보기', '자세히'],
  },
};

const LATIN_OG_FONT = "system-ui, 'Helvetica Neue', 'Noto Sans', sans-serif";
const PRESENTATION: Readonly<Record<Locale, LocalePresentation>> = {
  en: {
    sentenceSeparator: ' ',
    showEnglishMedicalName: false,
    og: { fontFamily: LATIN_OG_FONT, titleLayout: 'balanced', lowercaseLabels: true },
  },
  zh: {
    sentenceSeparator: '',
    showEnglishMedicalName: true,
    og: {
      fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', system-ui, sans-serif",
      titleLayout: 'segmented',
    },
  },
  fr: {
    sentenceSeparator: ' ',
    showEnglishMedicalName: false,
    og: { fontFamily: LATIN_OG_FONT, titleLayout: 'balanced' },
  },
  es: {
    sentenceSeparator: ' ',
    showEnglishMedicalName: false,
    og: { fontFamily: LATIN_OG_FONT, titleLayout: 'balanced' },
  },
  de: {
    sentenceSeparator: ' ',
    showEnglishMedicalName: false,
    og: { fontFamily: LATIN_OG_FONT, titleLayout: 'balanced', hyphenate: true },
  },
  ja: {
    sentenceSeparator: '',
    showEnglishMedicalName: false,
    og: {
      fontFamily: "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', system-ui, sans-serif",
      titleLayout: 'segmented',
    },
  },
  ko: {
    sentenceSeparator: ' ',
    showEnglishMedicalName: false,
    og: {
      fontFamily: "'Apple SD Gothic Neo', 'Noto Sans KR', system-ui, sans-serif",
      titleLayout: 'balanced',
      keepWords: true,
    },
  },
};

// Route helpers are also bundled for the browser. Only full-registry consumers need the rendering settings.
export const LOCALES: Readonly<Record<Locale, LocaleInfo>> = /* @__PURE__ */ Object.fromEntries(
  /* @__PURE__ */ LOCALE_CODES.map((code) => [code, { ...BASE_LOCALES[code], ...PRESENTATION[code] }]),
) as Record<Locale, LocaleInfo>;

export const DEFAULT_LOCALE: Locale = 'en';
export const CONTENT_SOURCE_LOCALE: Locale = 'zh';

export const ENABLED_LOCALES: readonly Locale[] = LOCALE_CODES.filter((code) => BASE_LOCALES[code].enabled);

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
