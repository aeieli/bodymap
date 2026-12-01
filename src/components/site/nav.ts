export type Section = 'region' | 'symptom' | 'disease' | 'pain' | 'vital';

export const NAV: readonly { section: Section; href: string }[] = [
  { section: 'region', href: '/find/' },
  { section: 'symptom', href: '/find/?step=symptoms' },
  { section: 'disease', href: '/diseases/' },
  { section: 'pain', href: '/pain/' },
  { section: 'vital', href: '/vitals/' },
];
