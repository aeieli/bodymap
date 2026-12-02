import { localePath, type Locale } from '../i18n/locales';
import type { ContentIndex } from './content-index';
import type { Content } from './schema';

export type SearchKind = 'symptom' | 'disease' | 'pain';

export interface SearchEntry {
  kind: SearchKind;
  id: string;
  label: string;
  /** One quiet line under the label: the diseases a symptom points to, or a disease's body system. */
  hint: string;
  href: string;
  /** Normalised words that find this entry. */
  terms: readonly string[];
}

// People type 疼 and 痛 interchangeably (肚子疼, 肚子痛), add spaces, brackets or hyphens, drop accents (rinon for
// riñón), type ss for ß and use either apostrophe; none of that should miss. Only Latin accents are dropped: the
// Japanese voicing marks (が) and Hangul recompose under NFC.
export function normalise(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/疼/g, '痛')
    .replace(/[\s()（）、,，。.·:：;；/'’‘`\-]+/g, '');
}

const KIND_ORDER: Readonly<Record<SearchKind, number>> = { symptom: 0, disease: 1, pain: 2 };
const MIN_CONTAINED_TERM = 2;

/** The names inside a label like 胃食管反流病（烧心、反酸）or GERD (heartburn, acid reflux): the whole, the part before the bracket, each part inside. */
function nameParts(label: string): string[] {
  const match = /^(.*?)\s*[（(](.*)[）)]$/.exec(label);
  return match ? [label, match[1]!, ...match[2]!.split(/[、,，]\s*/)] : [label];
}

export function buildSearchIndex(
  content: Pick<Content, 'symptoms' | 'diseases' | 'painTypes'>,
  index: Pick<ContentIndex, 'bySymptom'>,
  chapterName: (id: string) => string,
  locale: Locale,
): SearchEntry[] {
  const words = (list: readonly string[]) => [...new Set(list.map(normalise).filter(Boolean))];
  return [
    ...content.symptoms.map((s): SearchEntry => ({
      kind: 'symptom',
      id: s.id,
      label: s.name,
      hint: (index.bySymptom.get(s.id) ?? []).slice(0, 3).map((d) => nameParts(d.name)[1] ?? d.name).join(' · '),
      href: localePath(locale, `/find/?s=${s.id}`),
      terms: words([...nameParts(s.name), ...s.aliases]),
    })),
    ...content.diseases.map((d): SearchEntry => ({
      kind: 'disease',
      id: d.id,
      label: d.name,
      hint: chapterName(d.chapter),
      href: localePath(locale, `/disease/${d.id}/`),
      terms: words([...nameParts(d.name), d.en]),
    })),
    ...content.painTypes.map((p): SearchEntry => ({
      kind: 'pain',
      id: p.id,
      label: p.name,
      hint: p.plain.card.join(' · '),
      href: localePath(locale, `/pain/${p.id}/`),
      terms: words([p.name, p.en]),
    })),
  ];
}

// 0: a term is the query; 1: a term starts with it; 2: a term contains it; 3: the query contains a whole term, as
// when someone types a sentence (右下腹痛了两天) around a symptom name.
function score(terms: readonly string[], query: string): number {
  let best = Infinity;
  for (const term of terms) {
    if (term === query) return 0;
    if (term.startsWith(query)) best = Math.min(best, 1);
    else if (term.includes(query)) best = Math.min(best, 2);
    else if (term.length >= MIN_CONTAINED_TERM && query.includes(term)) best = Math.min(best, 3);
  }
  return best;
}

// Words a question wraps around what it asks about (what is colic, what does referred pain mean).
const QUESTION_WORDS = new Set(
  'what whats is are was a an the does do did mean means meaning of i my me have has it its why how when should can could about define called'.split(' '),
);

function withoutQuestionWords(text: string): string {
  return text
    .replace(/['’]s\b/gi, '')
    .split(/[\s?!.,;:'’]+/)
    .filter((word) => word && !QUESTION_WORDS.has(word.toLowerCase()))
    .join(' ');
}

/** Entries for what someone typed, closest first; symptoms before diseases before pain terms on equal closeness. */
export function search(entries: readonly SearchEntry[], text: string, limit = 8): SearchEntry[] {
  const hits = rank(entries, text, limit);
  if (hits.length > 0) return hits;
  const asked = withoutQuestionWords(text);
  return asked && asked !== text.trim() ? rank(entries, asked, limit) : [];
}

function rank(entries: readonly SearchEntry[], text: string, limit: number): SearchEntry[] {
  const query = normalise(text);
  if (!query) return [];
  return entries
    .map((entry, order) => ({ entry, order, score: score(entry.terms, query) }))
    .filter((hit) => hit.score < Infinity)
    .sort((a, b) => a.score - b.score || KIND_ORDER[a.entry.kind] - KIND_ORDER[b.entry.kind] || a.order - b.order)
    .slice(0, limit)
    .map((hit) => hit.entry);
}

/**
 * Where /find/?q= sends a typed query: the closest entry's page, so a symptom opens the finder on it and a disease or
 * pain term opens its own page. Null when nothing matches.
 */
export function searchTarget(entries: readonly SearchEntry[], text: string): string | null {
  return search(entries, text, 1)[0]?.href ?? null;
}
