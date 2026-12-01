import type { Urgency } from '../domain/types';

// How each urgency reads in lookup flows: what to do, in everyday words.
export const URGENCY_PLAIN: Readonly<Record<Urgency, string>> = {
  emergency: '可能要立即急诊',
  soon: '尽快就医',
  routine: '门诊就医',
};

// Directory headings for the same three levels.
export const URGENCY_GROUP: Readonly<Record<Urgency, string>> = {
  emergency: '可能需要立即急诊',
  soon: '一两天内看医生',
  routine: '普通门诊、长期管理',
};
