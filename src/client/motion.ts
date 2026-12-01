/**
 * The site's motion language for scripts. CSS reads the same values from the custom properties in global.css
 * (`--dur-*`, `--ease-*`); motion.test.ts keeps the two in step and rejects durations and curves written anywhere else.
 */
export const DURATION = {
  /** Press, hover and colour, dropdowns, anything people do over and over. */
  fast: 120,
  /** Popovers, step panels, notices, a list that swaps its content. */
  base: 200,
  /** Sheets, the phone menu, the canvas and body crossfades. */
  slow: 320,
} as const;

export const EASE = {
  /** Enter, exit and state changes: starts at full speed, settles softly. */
  out: 'cubic-bezier(0.22, 1, 0.36, 1)',
  /** Something already on screen moving to a new place. */
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  /** Sheets and drawers (the iOS sheet curve). */
  sheet: 'cubic-bezier(0.32, 0.72, 0, 1)',
} as const;

/** Critically damped spring responses in seconds (Apple's "response"), for the 3D viewer. */
export const SPRING = {
  /** The camera turning to a view or framing a region. */
  camera: 0.45,
  /** A region's light coming on or going off. */
  light: 0.16,
  /** The press marker sinking into the skin. */
  press: 0.12,
} as const;

/** The vertical distance an entering element travels, and the scale of a pressed control; both are 0 / 1 for less motion. */
export const RISE_PX = 8;
export const PRESS_SCALE = 0.97;

export const reducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
