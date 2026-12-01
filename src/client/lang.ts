import { LOCALES, type Locale } from '../i18n/locales';
import { CHOICE_KEY, localeOfTag, suggestion } from '../i18n/suggest';

// The DOM side of src/i18n/suggest.ts: read the page's language and alternates, show the bar, remember choices.
function remember(locale: Locale | null): void {
  try {
    if (locale) localStorage.setItem(CHOICE_KEY, locale);
  } catch {
    // Storage can be blocked; the bar then simply shows again next time.
  }
}

function stored(): string | null {
  try {
    return localStorage.getItem(CHOICE_KEY);
  } catch {
    return null;
  }
}

const current = localeOfTag(document.documentElement.lang) ?? 'en';

// Switcher links keep the reader's place: the finder's state lives in the query string.
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-lang]')) {
  link.addEventListener('click', () => {
    remember(localeOfTag(link.dataset.lang));
    link.href = `${link.pathname}${location.search}${location.hash}`;
  });
}

const alternates = Object.fromEntries(
  [...document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')].map((link) => [link.hreflang, link.href]),
);
const offer = suggestion({ current, stored: stored(), browser: navigator.languages ?? [navigator.language], alternates });

if (offer) {
  const text = LOCALES[offer.locale].bar;
  const bar = document.createElement('div');
  bar.className = 'lang-bar';
  bar.lang = LOCALES[offer.locale].tag;
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', text.message);
  const message = document.createElement('span');
  message.textContent = text.message;
  const link = document.createElement('a');
  link.href = `${new URL(offer.href).pathname}${location.search}${location.hash}`;
  link.hreflang = LOCALES[offer.locale].tag;
  link.textContent = text.link;
  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', text.close);
  close.textContent = '×';
  bar.append(message, link, close);
  document.body.prepend(bar);
  link.addEventListener('click', () => remember(offer.locale));
  close.addEventListener('click', () => {
    remember(current);
    bar.remove();
  });
}
