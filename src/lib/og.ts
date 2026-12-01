import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Bytes per share card; scripts/og/render-og.mjs lowers the WebP quality until a card fits. */
export const OG_BUDGET = 120 * 1024;

export type OgKind = 'disease' | 'symptom';

/** The page's share card from `npm run og:build`, or undefined so Seo falls back to the site card. */
export function ogImage(kind: OgKind, id: string): string | undefined {
  const path = `/og/${kind}/${id}.webp`;
  return existsSync(join(process.cwd(), 'public', path)) ? path : undefined;
}
