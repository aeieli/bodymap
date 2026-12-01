import type { Locale } from '../i18n/locales';
import { CHOICE_KEY, localeOfTag } from '../i18n/suggest';
import { DURATION, EASE, reducedMotion } from './motion';

// The DOM side of src/i18n/suggest.ts: remember the reader's language choices and take the suggestion bar away.
function remember(locale: Locale | null): void {
  try {
    if (locale) localStorage.setItem(CHOICE_KEY, locale);
  } catch {
    // Storage can be blocked; the bar then simply shows again next time.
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

// The bar itself is put on the page before its first paint by the inline script from suggestionScript().
const bar = document.querySelector<HTMLElement>('.lang-bar');
const offered = localeOfTag(bar?.dataset.offer);
if (bar && offered) {
  const link = bar.querySelector('a')!;
  link.addEventListener('click', () => {
    remember(offered);
    // The finder keeps its state in the address, which may have changed since the bar was made.
    link.href = `${link.pathname}${location.search}${location.hash}`;
  });
  bar.querySelector('button')!.addEventListener('click', () => {
    remember(current);
    close(bar);
  });
}

// The bar fades and the page closes the gap it leaves, instead of jumping up by its height.
function close(bar: HTMLElement): void {
  if (bar.dataset.closing) return;
  bar.dataset.closing = 'true';
  if (reducedMotion()) {
    bar.remove();
    return;
  }
  const height = bar.offsetHeight;
  bar.style.overflow = 'hidden';
  bar.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DURATION.fast, easing: EASE.out, fill: 'forwards' });
  bar
    .animate([{ height: `${height}px`, paddingTop: getComputedStyle(bar).paddingTop, paddingBottom: getComputedStyle(bar).paddingBottom }, { height: '0px', paddingTop: '0px', paddingBottom: '0px' }], {
      duration: DURATION.base,
      easing: EASE.inOut,
      fill: 'forwards',
    })
    .finished.then(() => bar.remove(), () => bar.remove());
}
