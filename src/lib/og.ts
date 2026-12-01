import { existsSync } from 'node:fs';
import { join } from 'node:path';

export type OgKind = 'disease' | 'symptom';

/** The page's share card from `npm run og:build`, or undefined so Seo falls back to the site card. */
export function ogImage(kind: OgKind, id: string): string | undefined {
  const path = `/og/${kind}/${id}.png`;
  return existsSync(join(process.cwd(), 'public', path)) ? path : undefined;
}
