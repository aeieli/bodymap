const GAP = 8;

/**
 * Places a popover next to the button that opened it. Native popovers give Esc, outside-click dismissal and focus
 * return; they render in the top layer, so they need a position. Several buttons may open one popover (the © in a
 * viewer corner and in the footer); the last one clicked is the anchor. Narrow screens show it as a bottom sheet in CSS.
 */
export function anchorPopover(panel: HTMLElement): void {
  let anchor: HTMLElement | null = null;
  const place = () => {
    if (!anchor || matchMedia('(max-width: 560px)').matches) {
      panel.style.left = panel.style.top = '';
      panel.style.removeProperty('--pop-origin');
      return;
    }
    const button = anchor.getBoundingClientRect();
    const box = panel.getBoundingClientRect();
    const left = Math.min(Math.max(GAP, button.right - box.width), innerWidth - box.width - GAP);
    const above = button.top - box.height - GAP;
    const top = Math.max(GAP, above >= GAP ? above : Math.min(button.bottom + GAP, innerHeight - box.height - GAP));
    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
    // The panel grows out of its button: the origin is the button's centre, on the edge that faces it.
    const x = Math.min(Math.max(0, button.left + button.width / 2 - left), box.width);
    panel.style.setProperty('--pop-origin', `${x}px ${top < button.top ? '100%' : '0'}`);
  };
  for (const button of document.querySelectorAll<HTMLElement>(`[popovertarget="${panel.id}"]`)) {
    button.addEventListener('click', () => (anchor = button));
  }
  panel.addEventListener('toggle', (event) => {
    const open = (event as ToggleEvent).newState === 'open';
    for (const button of document.querySelectorAll<HTMLElement>(`[popovertarget="${panel.id}"]`)) {
      button.setAttribute('aria-expanded', String(open && button === anchor));
    }
    if (open) {
      place();
      addEventListener('scroll', place, { passive: true });
      addEventListener('resize', place);
    } else {
      removeEventListener('scroll', place);
      removeEventListener('resize', place);
    }
  });
}
