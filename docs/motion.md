# Motion

One set of durations and curves serves the whole site. Each change on screen uses the token for its kind of change, so the same kind of change moves the same way everywhere.

## Tokens

CSS reads the custom properties in `src/styles/global.css`. Scripts read the same values from `src/client/motion.ts`. `src/client/motion.test.ts` fails when the two differ, when a stylesheet writes a transition with its own duration or curve, when a keyframe loop appears outside the pain drawings, and when a script animation passes its own `duration` or `easing`.

| Token | Value | Used for |
| --- | --- | --- |
| `--dur-fast` / `DURATION.fast` | 120 ms | Press, hover and colour changes, the search list, a popover closing, a tab's panel, the page crossfade. Things people do over and over. |
| `--dur-base` / `DURATION.base` | 200 ms | Popovers opening, step panels, notices, a list that swaps its content, a sheet or menu closing, a layer crossfade. |
| `--dur-slow` / `DURATION.slow` | 320 ms | A sheet or the phone menu opening, the canvas fading in, the body crossfade after a sex switch. |
| `--ease-out` / `EASE.out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entering, leaving, and state changes. |
| `--ease-in-out` / `EASE.inOut` | `cubic-bezier(0.65, 0, 0.35, 1)` | Something on screen moving to a new place (the language bar closing its gap). |
| `--ease-sheet` / `EASE.sheet` | `cubic-bezier(0.32, 0.72, 0, 1)` | Sheets and drawers opening. |
| `--rise` | 8 px | How far an entering panel travels. |
| `--press` | 0.97 | The scale of a pressed button or card. |
| `--pop-scale` | 0.96 | The scale a popover grows from. |
| `SPRING.camera`, `.light`, `.press` | 0.45 s, 0.16 s, 0.12 s | Critically damped spring responses in the 3D viewer. |

## Rules

- Enter and leave along the same path: a step comes in from its side of the stepper (below or above on a wide screen, right or left on a phone), a sheet rises from the bottom edge and goes back down, a popover grows from the button that opened it.
- Close faster than open. A state that is reversible uses a CSS transition, not keyframes, so a second action mid-way continues from where the first left off.
- A press answers on pointer-down. Buttons and cards scale to `--press`; flat chips and bands take their tint at once instead, because their thin borders shimmer when scaled. Hover looks sit in `@media (hover: hover)`.
- Direct manipulation follows the pointer one to one: the body drag, the pain level slider, the phone sheet's handle. The release continues at the pointer's speed.
- Content that changes while someone types (search results, the blood pressure answer) changes in place without animating.
- With `prefers-reduced-motion: reduce`, `--rise`, `--press` and `--pop-scale` become 0, 1 and 1, sheets and the menu fade in place, the camera jumps, keyframe loops stop, view transitions are off. Colour and opacity fades stay, because they still say what changed.

## Measuring

`node scripts/motion/measure.mjs [origin] [--throttle=4] [--json=out.json]` runs the heaviest transitions in system Chrome against a served `dist/` (`npx astro preview`) and prints, for each, the frame intervals, dropped frames, the longest animation frame and what script caused it, and layout shift.
