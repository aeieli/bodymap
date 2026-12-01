// Body-system chapters, named after the Chinese MSD Manual consumer edition. Array order is display order.
export const CHAPTER_IDS = [
  'heart-vessels',
  'lungs-airways',
  'digestive',
  'liver-gallbladder-pancreas',
  'kidney-urinary',
  'bones-joints-muscles',
  'brain-nerves',
  'hormones-metabolism',
  'blood',
  'ear-nose-throat',
  'eye',
  'skin',
  'womens-health',
  'sleep',
] as const;
export type ChapterId = (typeof CHAPTER_IDS)[number];
