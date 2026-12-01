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
  'womens-health',
  'sleep',
] as const;
export type ChapterId = (typeof CHAPTER_IDS)[number];

export const CHAPTER_ZH: Readonly<Record<ChapterId, string>> = {
  'heart-vessels': '心脏和血管',
  'lungs-airways': '肺和气道',
  digestive: '消化道',
  'liver-gallbladder-pancreas': '肝、胆和胰',
  'kidney-urinary': '肾和尿路',
  'bones-joints-muscles': '骨、关节和肌肉',
  'brain-nerves': '脑、脊髓和神经',
  'hormones-metabolism': '激素和代谢',
  blood: '血液',
  'ear-nose-throat': '耳鼻喉',
  eye: '眼',
  'womens-health': '女性健康',
  sleep: '睡眠',
};
