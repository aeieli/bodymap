# 3D pain viewer

`src/client/viewer/` draws the body from `public/models/*.glb` and paints the `HotSpot[]` that `evaluate()` returns. The viewer knows which regions a pattern names and whether a press drives it (`playback.ts`). It holds no other pain logic.

## Use it on a page

```astro
---
import BodyViewer from '../components/BodyViewer.astro';
---
<BodyViewer pattern={painType.pattern} caption="一句话说明" />
```

Props: `pattern`, `focus` (extra regions to frame), `layers` (`{skin, skeleton, organs, nerves, muscles}`), `view` (`front`, `back` or `side`), `height` (CSS length), `caption`, `label` (canvas text alternative).

The component loads three.js and `body-core.glb` only when it comes within 400 px of the viewport. Until then it shows a silhouette placeholder. Without WebGL 2 it shows the 2D canvas from `src/client/body-canvas.ts`. The © button opens the model attribution, and the 图层 button opens the layer toggles.

## The BodyViewer class

```ts
const viewer = new BodyViewer();
await viewer.mount(canvas, { pattern, focus, layers, view, theme, onPressChange });
viewer.setPattern(pattern | null);
viewer.focus(regionIds);
viewer.setLayers({ nerves: true });
viewer.setView('back');
viewer.press(); viewer.release();   // the keyboard path for tender and rebound
viewer.dispose();
```

Read-only: `view`, `pressed`, `currentSpots`, `getLayers()`.

## How it renders

- **One WebGL context per page.** `hub.ts` owns one offscreen `WebGLRenderer` and the loaded geometry. Each viewer renders into it and copies the result onto its own 2D canvas. The viewer under the pointer, else the last-used viewer that is at least half visible, else the most visible viewer animates. The other viewers keep their strongest still frame (`stillSpots()`), which is also the reduced-motion frame.
- **Glow.** `glow-shader.ts` adds 16 spot uniforms to the skin, nerve and organ materials through `onBeforeCompile`. Each fragment tints toward the spot's hue by world-space distance: a Gaussian for `glow`, a thin band at the radius for `ring`. Because the glow uses distance, a spot on the back of the thigh also lights the sciatic nerve under it.
- **Referred pain.** The `sourceMesh` organ is drawn after the see-through layers, opaque, and its colour follows the strongest `source` spot.
- **Camera.** `framing.ts` picks the view from the regions' sides and fits their anchors and radii. Critically damped springs (`spring.ts`) move the camera. A new focus starts from the current camera position and velocity.
- **Pausing.** The loop stops when nothing changed for 30 frames, when the tab is hidden, and for viewers outside the viewport.

## Palette

The test in `palette.test.ts` holds every hue to 3:1 against the background, the floor and the translucent skin of its theme.

| Hue | Light base | Light core | Dark base | Dark core |
|---|---|---|---|---|
| ache | `#D9541A` | `#F08A3C` | `#F07A3A` | `#FFB27A` |
| sharp | `#E0283C` | `#FF9A8C` | `#FF4F5E` | `#FFC2B8` |
| source | `#8A4FD8` | `#C9A8F5` | `#A97CF0` | `#DCC8FA` |

Light theme: background `#FFFFFF`, floor `#EAF4FB`, skin `#DCE6EE` at 30 % opacity, skeleton `#EFE8D8`, nerves `#E9D27C`. Dark theme applies only on pages whose `color-scheme` allows dark.

## The gallery

`/dev/pain-gallery/` (noindex) shows one viewer per pattern kind. Screenshots from Chrome on `npm run preview`, two frames per moving kind:

![gallery](img/viewer/gallery.jpg)

| Kind | Frames |
|---|---|
| radiate | ![](img/viewer/radiate-a.jpg) ![](img/viewer/radiate-b.jpg) |
| referred | ![](img/viewer/referred-a.jpg) ![](img/viewer/referred-b.jpg) |
| rebound (idle, pressed, released, later) | ![](img/viewer/rebound-idle.jpg) ![](img/viewer/rebound-pressed.jpg) ![](img/viewer/rebound-released.jpg) ![](img/viewer/rebound-later.jpg) |

The other kinds are in `docs/img/viewer/`. `radiate.gif` and `rebound.gif` there are made from the viewer canvas at 80 ms per frame.

## Pre-rendered clips

Cards and thumbnails use looping videos that this viewer renders offline through `frameNow()` and `renderAt()`. See [Pre-rendered pain clips](clips.md).
