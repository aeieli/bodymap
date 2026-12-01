import { evaluate } from '../domain/evaluate';
import { REGIONS } from '../domain/regions';
import type { HotSpot, Pattern, PointerInput, Region, Vec3 } from '../domain/types';

type View = 'front' | 'back';

const WIDTH = 640;
const HEIGHT = 520;
const MARGIN = 20;
const SCALE = (HEIGHT - 2 * MARGIN) / 1.8;
const CENTER_X: Record<View, number> = { front: WIDTH / 4, back: (3 * WIDTH) / 4 };
const SIDE_TOLERANCE = 0.02;

const HUE_RGB: Record<HotSpot['hue'], string> = {
  ache: '242, 140, 40',
  sharp: '220, 40, 60',
  source: '40, 110, 220',
};

// Front view: the viewer faces the body, so the body's left (+x) lands on the viewer's right. Back view mirrors it.
function project(view: View, x: number, y: number): [number, number] {
  const mirror = view === 'front' ? 1 : -1;
  return [CENTER_X[view] + mirror * x * SCALE, HEIGHT - MARGIN - y * SCALE];
}

function unproject(view: View, px: number, py: number): [number, number] {
  const mirror = view === 'front' ? 1 : -1;
  return [(mirror * (px - CENTER_X[view])) / SCALE, (HEIGHT - MARGIN - py) / SCALE];
}

function viewsFor(position: Vec3): View[] {
  const z = position[2];
  if (z > SIDE_TOLERANCE) return ['front'];
  if (z < -SIDE_TOLERANCE) return ['back'];
  return ['front', 'back'];
}

function limb(ctx: CanvasRenderingContext2D, view: View, from: [number, number], to: [number, number], width: number) {
  ctx.lineWidth = width * SCALE;
  ctx.beginPath();
  ctx.moveTo(...project(view, ...from));
  ctx.lineTo(...project(view, ...to));
  ctx.stroke();
}

function drawSilhouette(ctx: CanvasRenderingContext2D, view: View) {
  ctx.fillStyle = ctx.strokeStyle = '#d7e6f0';
  ctx.lineCap = 'round';
  const [hx, hy] = project(view, 0, 1.635);
  ctx.beginPath();
  ctx.ellipse(hx, hy, 0.085 * SCALE, 0.11 * SCALE, 0, 0, 2 * Math.PI);
  ctx.fill();
  limb(ctx, view, [0, 1.52], [0, 1.44], 0.09);
  ctx.beginPath();
  for (const [x, y] of [[-0.2, 1.44], [0.2, 1.44], [0.16, 1.1], [0.17, 0.86], [-0.17, 0.86], [-0.16, 1.1]] as const) {
    ctx.lineTo(...project(view, x, y));
  }
  ctx.closePath();
  ctx.fill();
  for (const side of [1, -1]) {
    limb(ctx, view, [side * 0.2, 1.42], [side * 0.24, 1.06], 0.075);
    limb(ctx, view, [side * 0.24, 1.06], [side * 0.26, 0.8], 0.06);
    limb(ctx, view, [side * 0.09, 0.86], [side * 0.09, 0.5], 0.12);
    limb(ctx, view, [side * 0.09, 0.5], [side * 0.09, 0.05], 0.09);
  }
}

function drawSpot(ctx: CanvasRenderingContext2D, view: View, spot: HotSpot) {
  if (spot.intensity <= 0.001) return;
  const [cx, cy] = project(view, spot.position[0], spot.position[1]);
  const radius = spot.radius * SCALE;
  const rgb = HUE_RGB[spot.hue];
  if (spot.shape === 'ring') {
    ctx.strokeStyle = `rgba(${rgb}, ${spot.intensity})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.stroke();
    return;
  }
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  gradient.addColorStop(0, `rgba(${rgb}, ${spot.intensity})`);
  gradient.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function regionAt(view: View, px: number, py: number): Region | null {
  const [x, y] = unproject(view, px, py);
  let best: Region | null = null;
  let bestDistance = Infinity;
  for (const region of Object.values(REGIONS)) {
    if (region.id === 'whole-body' || !viewsFor(region.anchor).includes(view)) continue;
    const d = Math.hypot(region.anchor[0] - x, region.anchor[1] - y);
    if (d < Math.max(region.radius, 0.04) && d < bestDistance) {
      best = region;
      bestDistance = d;
    }
  }
  return best;
}

export function mountBodyCanvas(canvas: HTMLCanvasElement, replay: HTMLButtonElement | null): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const patterns = JSON.parse(canvas.dataset.patterns ?? '[]') as Pattern[];
  let startMs = performance.now();
  let input: PointerInput = { pressing: null, releasedAtSec: null };
  const now = () => (performance.now() - startMs) / 1000;

  canvas.addEventListener('pointerdown', (event) => {
    const box = canvas.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * WIDTH;
    const py = ((event.clientY - box.top) / box.height) * HEIGHT;
    const region = regionAt(px < WIDTH / 2 ? 'front' : 'back', px, py);
    if (!region) return;
    canvas.setPointerCapture(event.pointerId);
    input = { pressing: region.id, releasedAtSec: null };
  });
  const release = () => {
    if (input.pressing !== null) input = { pressing: null, releasedAtSec: now() };
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  replay?.addEventListener('click', () => {
    startMs = performance.now();
    input = { pressing: null, releasedAtSec: null };
  });

  const frame = () => {
    const t = now();
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    drawSilhouette(ctx, 'front');
    drawSilhouette(ctx, 'back');
    for (const pattern of patterns) {
      for (const spot of evaluate(pattern, REGIONS, t, input)) {
        for (const view of viewsFor(spot.position)) drawSpot(ctx, view, spot);
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
