import type { Region } from '../domain/types';

// Where a body-space point lands on the Stage 4c body stills (public/clips/body/{front,back}.webp, 560x760 CSS px).
// Measured on the stills: the midline is the centre column, the soles sit 5 px above the bottom edge, and one metre is
// 421 CSS px. The camera is far enough away that perspective moves a point by a few pixels at most.
const WIDTH = 560;
const HEIGHT = 760;
const SOLE_Y = 755;
const PX_PER_M = 421;

export interface PosterPoint {
  view: 'front' | 'back';
  /** Percent of the still's width and height, for absolutely positioned markers. */
  left: number;
  top: number;
}

export function posterPoint(region: Pick<Region, 'anchor' | 'side'>): PosterPoint {
  const [x, y] = region.anchor;
  const view = region.side === 'back' ? 'back' : 'front';
  // Seen from the front the body's left (+x) is on the viewer's right; the back still mirrors that.
  const column = WIDTH / 2 + (view === 'front' ? x : -x) * PX_PER_M;
  const row = SOLE_Y - y * PX_PER_M;
  const percent = (value: number, size: number) => Math.round((value / size) * 1000) / 10;
  return { view, left: percent(column, WIDTH), top: percent(row, HEIGHT) };
}
