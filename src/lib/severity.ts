import type { VitalBand } from '../domain/types';

export const SEVERITY_ZH: Readonly<Record<VitalBand['severity'], string>> = {
  low: '偏低',
  normal: '正常',
  elevated: '偏高',
  high: '高',
  critical: '危险',
};
