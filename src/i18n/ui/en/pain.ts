import type { Dict } from '../types';

const lower = (text: string) => (/^[A-Z](?![A-Z0-9])/.test(text) ? text[0]!.toLowerCase() + text.slice(1) : text);

export const pain: Dict['pain'] = {
  card: (parts) => parts.join(', '),
  firstSentence: (text) => text.split(/(?<=[.!?])\s/)[0]!,
  doctorsCall: (term) => `Doctors call it “${lower(term)}”`,
  navLabel: 'Pain terms',
  index: {
    title: 'Pain dictionary: radiating, colicky and referred pain',
    description: (count) =>
      `What do doctors mean by radiating, referred, colicky or rebound pain? ${count} pain terms, each shown on a 3D body and explained in plain words.`,
    lede: (count) => `What do doctors mean by “radiating”, “colicky” or “rebound” pain? ${count} terms, each with a 3D animation and one plain sentence.`,
    diseaseCount: (count) => (count === 1 ? '1 condition on this site hurts like this' : `${count} conditions on this site hurt like this`),
  },
  page: {
    viewerLabel: (term, card) => `3D demonstration of ${lower(term)}: ${lower(card)}`,
    legendPain: 'Pain',
    legendSource: 'The organ with the problem',
    variants: 'Common forms',
    hints: {
      tender: 'Press and hold the glowing circle on the model, or use the Press button at the bottom left',
      rebound: 'Press the circle, then let go: it glows brighter as you release. That is rebound tenderness',
      referred: 'Purple is the organ with the actual problem; orange is where the pain is felt',
    },
    mechanism: 'Why it happens',
    seenIn: 'Common in',
    confusable: (term, other) => `${term} vs ${lower(other)}: how to tell them apart`,
    confusableMore: (others) => `The table also compares ${others.map(lower).join(' and ')}, which people also mix up with it.`,
    compareColumn: 'Compared',
    feelsLike: 'Feels like',
    whatItIs: 'What it is',
    example: 'Example',
  },
};
