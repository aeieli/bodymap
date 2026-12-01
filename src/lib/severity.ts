import type { VitalBand } from '../domain/types';

export const SEVERITY_ZH: Readonly<Record<VitalBand['severity'], string>> = {
  low: '偏低',
  normal: '正常',
  elevated: '偏高',
  high: '高',
  critical: '危险',
};

/** The band most people mean by "normal": the one named 正常 when a reading has several normal bands (心率: 运动员 and 成人). */
export function normalBand(bands: readonly VitalBand[]): VitalBand | undefined {
  const normal = bands.filter((b) => b.severity === 'normal');
  return normal.find((b) => b.label.includes('正常')) ?? normal[0];
}
