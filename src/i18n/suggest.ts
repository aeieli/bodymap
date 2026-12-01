import { ENABLED_LOCALES, LOCALES, type Locale } from './locales';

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

/**
 * suggestion() as plain JavaScript, for the inline script that puts the bar on the page before its first paint. A module
 * script runs after the page has painted, so a bar it adds pushes everything down. suggest.test.ts holds the two to the
 * same answers.
 */
export const SUGGESTION_JS = `function (current, stored, browser, alternates, enabled) {
  function localeOf(tag) {
    var code = String(tag == null ? '' : tag).toLowerCase();
    if (/^zh-(tw|hk|mo|hant)/.test(code)) return null;
    var base = code.split('-')[0];
    return enabled.indexOf(base) >= 0 ? base : null;
  }
  var versions = {};
  for (var hreflang in alternates) {
    var locale = localeOf(hreflang);
    if (locale && !(locale in versions)) versions[locale] = alternates[hreflang];
  }
  var wanted = localeOf(stored);
  for (var i = 0; !wanted && i < browser.length; i++) wanted = localeOf(browser[i]);
  if (!wanted || wanted === current || !versions[wanted]) return null;
  return { locale: wanted, href: versions[wanted] };
}`;

/** The inline script that shows the bar on a page in `current`; src/client/lang.ts wires its link and close button. */
export function suggestionScript(current: Locale): string {
  const bars = Object.fromEntries(ENABLED_LOCALES.map((code) => [code, { ...LOCALES[code].bar, tag: LOCALES[code].tag }]));
  const data = JSON.stringify({ current, enabled: ENABLED_LOCALES, key: CHOICE_KEY, bars }).replace(/</g, '\\u003c');
  return `(function () {
  var decide = ${SUGGESTION_JS};
  var data = ${data};
  var stored = null;
  try { stored = localStorage.getItem(data.key); } catch (error) {}
  var alternates = {};
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (link) { alternates[link.hreflang] = link.href; });
  var offer = decide(data.current, stored, navigator.languages || [navigator.language], alternates, data.enabled);
  if (!offer) return;
  var text = data.bars[offer.locale];
  var bar = document.createElement('div');
  bar.className = 'lang-bar';
  bar.lang = text.tag;
  bar.dataset.offer = offer.locale;
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', text.message);
  var message = document.createElement('span');
  message.textContent = text.message;
  var link = document.createElement('a');
  var target = new URL(offer.href);
  link.href = target.pathname + location.search + location.hash;
  link.hreflang = text.tag;
  link.textContent = text.link;
  var close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', text.close);
  close.textContent = '\u00d7';
  bar.append(message, link, close);
  document.body.prepend(bar);
})();`;
}
