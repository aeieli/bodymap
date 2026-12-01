export type Section = 'region' | 'symptom' | 'disease' | 'pain' | 'vital';

export const NAV: readonly { section: Section; zh: string; href: string }[] = [
  { section: 'region', zh: '按部位', href: '/find/' },
  { section: 'symptom', zh: '按症状', href: '/find/?step=symptoms' },
  { section: 'disease', zh: '按疾病', href: '/diseases/' },
  { section: 'pain', zh: '疼痛词典', href: '/pain/' },
  { section: 'vital', zh: '身体数值', href: '/vitals/' },
];
