import type { BodyViewer } from './viewer/body-viewer';

const ready = new WeakMap<HTMLElement, BodyViewer>();

export function markViewerReady(figure: HTMLElement, viewer: BodyViewer): void {
  ready.set(figure, viewer);
  figure.dispatchEvent(new CustomEvent('bodyviewer:ready', { detail: viewer, bubbles: true }));
}

/** The viewer inside a BodyViewer figure once its model is drawn; never resolves if WebGL is unavailable. */
export function whenViewer(figure: HTMLElement): Promise<BodyViewer> {
  const viewer = ready.get(figure);
  if (viewer) return Promise.resolve(viewer);
  return new Promise((resolve) => {
    figure.addEventListener('bodyviewer:ready', (event) => resolve((event as CustomEvent<BodyViewer>).detail), { once: true });
  });
}
