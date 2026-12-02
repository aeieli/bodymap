import { ENABLED_LOCALES, type Locale } from './locales';
import type { Dict } from './ui/types';

export type { Dict };

const DICTS = import.meta.glob<Partial<Record<Locale, Dict>>>('./ui/*/index.ts', { eager: true });

/** The interface strings for a language. Throws for a language that is enabled without a dictionary. */
export function ui(locale: Locale): Dict {
  const dict = DICTS[`./ui/${locale}/index.ts`]?.[locale];
  if (!dict) throw new Error(`No interface dictionary for ${locale}; export ${locale} from src/i18n/ui/${locale}/index.ts`);
  return dict;
}

export const UI_LOCALES = ENABLED_LOCALES;
