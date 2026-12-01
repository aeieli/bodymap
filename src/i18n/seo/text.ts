import { LOCALES, type Locale } from '../locales';

export const textLength = (text: string) => [...text].length;

const SENTENCE_END = /[。！？]|[.!?](?=\s|$)/g;

/** Clips a description to the length search results show, ending on a full stop where one fits. */
export function clipDescription(text: string, locale: Locale): string {
  const { min, max } = LOCALES[locale].description;
  if (textLength(text) <= max) return text;
  const head = [...text].slice(0, max).join('');
  const ends = [...head.matchAll(SENTENCE_END)].map((m) => m.index + 1);
  const stop = ends.at(-1) ?? 0;
  return textLength(head.slice(0, stop)) >= min ? head.slice(0, stop).trimEnd() : `${[...head].slice(0, max - 1).join('').trimEnd()}…`;
}
