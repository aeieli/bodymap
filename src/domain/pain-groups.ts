// How the pain dictionary lists its terms. Array order is display order; every pain type sits in exactly one group.
export const PAIN_GROUPS = [
  {
    id: 'moves',
    painTypes: ['radiating-pain', 'referred-pain', 'spreading-pain', 'migratory-shifting-pain', 'wandering-pain'],
  },
  {
    id: 'pressing',
    painTypes: ['tenderness', 'rebound-tenderness', 'percussion-tenderness', 'allodynia', 'hyperalgesia'],
  },
  {
    id: 'feel',
    painTypes: [
      'colic',
      'distending-pain',
      'stabbing-pain',
      'burning-pain',
      'dull-pain',
      'sharp-pain',
      'tearing-pain',
      'throbbing-pain',
      'lancinating-pain',
      'crushing-pain',
      'vague-pain',
      'aching-pain',
      'cramping-pain',
      'traction-pain',
    ],
  },
  { id: 'nerves', painTypes: ['neuropathic-pain', 'phantom-limb-pain'] },
] as const satisfies readonly { id: string; painTypes: readonly string[] }[];
export type PainGroupId = (typeof PAIN_GROUPS)[number]['id'];

// Terms people mix up, compared side by side on each term's page. A term may sit in several sets.
export const CONFUSABLE_SETS: readonly (readonly string[])[] = [
  ['radiating-pain', 'referred-pain', 'spreading-pain'],
  ['migratory-shifting-pain', 'wandering-pain'],
  ['tenderness', 'rebound-tenderness', 'percussion-tenderness'],
  ['allodynia', 'hyperalgesia', 'tenderness'],
  ['colic', 'cramping-pain', 'distending-pain'],
  ['stabbing-pain', 'lancinating-pain', 'sharp-pain'],
  ['dull-pain', 'vague-pain', 'aching-pain'],
  ['crushing-pain', 'tearing-pain', 'burning-pain'],
  ['throbbing-pain', 'crushing-pain'],
  ['neuropathic-pain', 'burning-pain', 'lancinating-pain'],
  ['phantom-limb-pain', 'neuropathic-pain'],
  ['traction-pain', 'radiating-pain'],
];

export function painGroupOf(id: string): PainGroupId | null {
  return PAIN_GROUPS.find((g) => (g.painTypes as readonly string[]).includes(id))?.id ?? null;
}

/** The other terms that share a set with this one, nearest set first, without repeats. */
export function confusableWith(id: string): string[] {
  const others = CONFUSABLE_SETS.filter((set) => set.includes(id)).flatMap((set) => set.filter((other) => other !== id));
  return [...new Set(others)];
}
