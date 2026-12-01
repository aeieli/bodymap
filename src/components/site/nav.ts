export type Section = 'region' | 'symptom' | 'disease' | 'pain' | 'vital';

export const NAV: readonly { section: Section; href: string }[] = [
  { section: 'symptom', href: '/find/' },
  { section: 'disease', href: '/diseases/' },
  { section: 'pain', href: '/pain/' },
  { section: 'vital', href: '/vitals/' },
];
