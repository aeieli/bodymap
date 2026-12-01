import type { VitalBand } from '../domain/types';

/** The band most people mean by "normal": the one marked usual when a reading has several normal bands. */
export function normalBand(bands: readonly VitalBand[]): VitalBand | undefined {
  const normal = bands.filter((b) => b.severity === 'normal');
  return normal.find((b) => b.usual) ?? normal[0];
}
