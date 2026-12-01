import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Locale } from '../i18n/locales';

/** Bytes per share card; scripts/og/render-og.mjs lowers the WebP quality until a card fits. */
export const OG_BUDGET = 120 * 1024;

export type OgKind = 'disease' | 'symptom';

/** Chinese cards keep their original URLs. */
export function ogCardKey(locale: Locale, key: string): string {
  return locale === 'zh' ? key : `${locale}/${key}`;
}

/** The unprefixed card path passed to Seo by the page template. */
export function ogImage(kind: OgKind, id: string): string {
  return `/og/${kind}/${id}.webp`;
}

export function localizeOgImage(locale: Locale, image = '/og/site.webp'): string {
  const key = /^\/og\/(site|(?:disease|symptom)\/[\w-]+)\.webp$/.exec(image)?.[1];
  if (!key) return image;

  // Keep the existing cards usable on checkouts that have yet to render the localized set.
  const candidates = [ogCardKey(locale, key), ogCardKey(locale, 'site'), key];
  const paths = candidates.map((candidate) => `/og/${candidate}.webp`);
  return paths.find((path) => existsSync(join(process.cwd(), 'public', path))) ?? '/og/site.webp';
}
