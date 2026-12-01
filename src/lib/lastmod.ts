import { createHash } from 'node:crypto';
import lastmodJson from '../content/lastmod.json';
import type { SitePage } from './site-pages';

// src/content/lastmod.json records, per content page, a fingerprint of the content it renders and the date that
// fingerprint last changed. `npm run seo:lastmod` restamps it; lastmod.test.ts fails when it is out of date. A page's
// date moves only when its content moves, never on a rebuild or a template change.
export interface Stamp {
  sha: string;
  date: string;
}
export type Stamps = Readonly<Record<string, Stamp>>;

export const STAMPS: Stamps = lastmodJson;

// `review` holds internal notes for the clinician reviewer that no page renders, so editing them moves no date.
export function fingerprint(source: unknown): string {
  const json = JSON.stringify(source, (key, value: unknown) => (key === 'review' ? undefined : value));
  return createHash('sha256').update(json).digest('hex').slice(0, 16);
}

/** The stamps for these pages: unchanged content keeps its date, new or changed content gets `today`. */
export function restamp(pages: readonly SitePage[], stored: Stamps, today: string): Record<string, Stamp> {
  const next: Record<string, Stamp> = {};
  for (const page of pages) {
    if (page.source === undefined) continue;
    const sha = fingerprint(page.source);
    next[page.path] = stored[page.path]?.sha === sha ? stored[page.path]! : { sha, date: today };
  }
  return next;
}

export function lastModified(path: string): string | null {
  return STAMPS[path]?.date ?? null;
}

/** 2026-12-01 -> 2026年12月1日 */
export function chineseDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}
