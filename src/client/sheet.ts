// A bottom sheet that follows the finger: drag its handle down and it moves with you, let go and it either settles back
// or closes, judged by where the drag was heading, not only where it stopped. The CSS transition does the settling, so
// it starts from wherever the finger left the sheet.

const SAMPLE_MS = 100;
// Apple's projection of where a flick comes to rest (the scroll view's normal deceleration rate, per millisecond).
const DECELERATION = 0.998;

/** Where a drag released at `offset` px moving at `velocity` px/s would come to rest. */
export function projectedOffset(offset: number, velocity: number): number {
  return offset + ((velocity / 1000) * DECELERATION) / (1 - DECELERATION);
}

/** Whether a release closes the sheet: when the drag would carry it past half its height. */
export function closesSheet(offset: number, velocity: number, height: number): boolean {
  return offset > 0 && projectedOffset(offset, velocity) > height / 2;
}

/** Pulling the sheet up past its open place: it follows less and less, so it feels held rather than stuck. */
export function rubberband(overshoot: number, size: number): number {
  const c = 0.55;
  return (overshoot * size * c) / (size + c * Math.abs(overshoot));
}

interface SheetOptions {
  /** Whether the sheet is open as a sheet right now (it is a side panel on wide screens). */
  active: () => boolean;
  dismiss: () => void;
}

export function followSheet(sheet: HTMLElement, handle: HTMLElement, { active, dismiss }: SheetOptions): void {
  let drag: { id: number; startY: number; samples: { y: number; ms: number }[] } | null = null;

  handle.addEventListener('pointerdown', (event) => {
    if (drag || !active() || event.button !== 0 || (event.target as Element).closest('button, a')) return;
    drag = { id: event.pointerId, startY: event.clientY, samples: [{ y: event.clientY, ms: event.timeStamp }] };
    handle.setPointerCapture(event.pointerId);
  });

  handle.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dy = event.clientY - drag.startY;
    sheet.style.transition = 'none';
    sheet.style.transform = `translateY(${dy >= 0 ? dy : -rubberband(-dy, sheet.offsetHeight)}px)`;
    drag.samples.push({ y: event.clientY, ms: event.timeStamp });
    while (drag.samples.length > 2 && event.timeStamp - drag.samples[0]!.ms > SAMPLE_MS) drag.samples.shift();
  });

  const end = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.id) return;
    const { startY, samples } = drag;
    drag = null;
    const first = samples[0]!;
    const seconds = (event.timeStamp - first.ms) / 1000;
    const velocity = seconds > 0.008 && event.timeStamp - samples.at(-1)!.ms < SAMPLE_MS / 2 ? (event.clientY - first.y) / seconds : 0;
    const offset = event.clientY - startY;
    // Hand the sheet back to its stylesheet transition, which runs from where the finger left it.
    sheet.style.transition = '';
    sheet.style.transform = '';
    if (event.type === 'pointerup' && closesSheet(offset, velocity, sheet.offsetHeight)) dismiss();
  };
  handle.addEventListener('pointerup', end);
  handle.addEventListener('pointercancel', end);
}
