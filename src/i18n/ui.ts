import { ENABLED_LOCALES, type Locale } from './locales';
import { en } from './ui/en';
import { es } from './ui/es';
import type { Dict } from './ui/types';
import { zh } from './ui/zh';

export type { Dict };

const DICTS: Partial<Record<Locale, Dict>> = { en, zh, es };

/** The interface strings for a language. Throws for a language that is enabled without a dictionary. */
export function ui(locale: Locale): Dict {
  const dict = DICTS[locale];
  if (!dict) throw new Error(`No interface dictionary for ${locale}; add src/i18n/ui/${locale}/`);
  return dict;
}

export const UI_LOCALES = ENABLED_LOCALES;
