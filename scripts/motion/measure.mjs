// Frame timing for the heaviest transitions: node scripts/motion/measure.mjs [origin] [--throttle=4] [--headed] [--json=out.json]
// Serve dist/ first (npx astro preview). Each scenario records every requestAnimationFrame interval, long animation
// frames and layout shifts in a window around one user action, in system Chrome with the GPU on.
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const args = process.argv.slice(2);
const origin = args.find((a) => !a.startsWith('--')) ?? 'http://127.0.0.1:4404';
const throttle = Number(args.find((a) => a.startsWith('--throttle='))?.split('=')[1] ?? 1);
const headed = args.includes('--headed');
const jsonOut = args.find((a) => a.startsWith('--json='))?.split('=')[1];

const INSTRUMENT = () => {
  const m = { frames: [], loaf: [], shifts: [] };
  window.__motion = m;
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      const top = [...e.scripts].sort((a, b) => b.duration - a.duration)[0];
      const cause = top ? `${top.invoker || top.invokerType} ${Math.round(top.duration)}ms` : `render ${Math.round(e.duration - (e.renderStart - e.startTime))}ms`;
      m.loaf.push({ start: e.startTime, duration: e.duration, blocking: e.blockingDuration, cause });
    }
  }).observe({ type: 'long-animation-frame', buffered: false });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) m.shifts.push({ start: e.startTime, value: e.value, input: e.hadRecentInput });
  }).observe({ type: 'layout-shift', buffered: true });
  const tick = (t) => {
    m.frames.push(t);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

function summarize(name, m, from, to, hz) {
  const frames = m.frames.filter((t) => t >= from && t <= to);
  const gaps = frames.slice(1).map((t, i) => t - frames[i]).sort((a, b) => a - b);
  const budget = 1000 / hz;
  const pick = (q) => gaps[Math.min(gaps.length - 1, Math.floor(q * gaps.length))] ?? 0;
  // A gap of 1.5 budgets or more means at least one display refresh went by without a new frame.
  const dropped = gaps.reduce((n, g) => n + Math.max(0, Math.round(g / budget) - 1), 0);
  const loaf = m.loaf.filter((e) => e.start + e.duration >= from && e.start <= to);
  const cls = m.shifts.filter((s) => !s.input && s.start >= from && s.start <= to).reduce((a, s) => a + s.value, 0);
  return {
    name,
    cause: loaf.sort((a, b) => b.duration - a.duration)[0]?.cause ?? '',
    frames: frames.length,
    p50: +pick(0.5).toFixed(1),
    p95: +pick(0.95).toFixed(1),
    max: +(gaps.at(-1) ?? 0).toFixed(1),
    dropped,
    longFrames: loaf.length,
    longestFrame: +Math.max(0, ...loaf.map((e) => e.duration)).toFixed(0),
    cls: +cls.toFixed(4),
  };
}

const browser = await chromium.launch({ channel: 'chrome', headless: !headed, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

// A cheap fingerprint of a canvas's pixels, to prove a 3D change was drawn and not only computed.
const canvasPrint = (page, selector) =>
  page.evaluate((selector) => {
    const canvas = document.querySelector(selector);
    if (!canvas) return null;
    const data = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    let sum = 0;
    for (let i = 0; i < data.length; i += 4 * 97) sum = (sum * 31 + data[i] + data[i + 1] * 3 + data[i + 2] * 7) % 1e9;
    return sum;
  }, selector);

/**
 * `expect` names what the action must have done on screen and checks it after the window, so a smooth frame count for an
 * action that did nothing is reported as a failure. `canvas` names a viewer canvas that must look different afterwards.
 */
async function scenario(name, { width = 1440, height = 900, path, ready, act, windowMs = 1200, expect, canvas }) {
  const phone = width < 600;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone, locale: 'zh-CN' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
  await page.addInitScript(INSTRUMENT);
  await page.goto(`${origin}${path}`);
  if (ready) await page.waitForSelector(ready, { timeout: 30000 });
  await page.waitForTimeout(800);
  const cdp = await context.newCDPSession(page);
  if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
  const hz = displayHz;
  const before = canvas ? await canvasPrint(page, canvas) : null;
  const from = await page.evaluate(() => performance.now());
  await act(page);
  await page.waitForTimeout(windowMs);
  const to = await page.evaluate(() => performance.now());
  const result = summarize(name, await page.evaluate(() => window.__motion), from, to, hz);
  const drawn = canvas ? (await canvasPrint(page, canvas)) !== before : true;
  const done = (expect ? await page.evaluate(expect) : true) && drawn;
  await context.close();
  return { ...result, hz, errors: errors.length, done };
}

// The display's refresh rate, from an empty page, so a busy page under test cannot make its own budget look larger.
const displayHz = await (async () => {
  const page = await browser.newPage();
  const hz = await page.evaluate(
    () =>
      new Promise((done) => {
        const t = [];
        const tick = (now) => (t.push(now) < 61 ? requestAnimationFrame(tick) : done(Math.round(60000 / (t[60] - t[0]) / 30) * 30));
        requestAnimationFrame(tick);
      }),
  );
  await page.close();
  return hz;
})();

const READY = 'figure.finder-viewer[data-state="ready"]';
const results = [];
results.push(
  await scenario('finder: pick a back region (camera turns, glow swells, panel enters)', {
    path: '/zh/find/',
    ready: READY,
    act: (page) => page.locator('a.region-chip[data-region="lower-back"]').click(),
    canvas: 'figure.finder-viewer canvas.gl',
    expect: () => !document.querySelector('[data-region-panel]').hidden,
  }),
);
results.push(
  await scenario('finder: view button front -> back', {
    path: '/zh/find/',
    ready: READY,
    act: (page) => page.locator('figure.finder-viewer [data-view="back"]').click(),
    canvas: 'figure.finder-viewer canvas.gl',
    expect: () => document.querySelector('figure.finder-viewer [data-view="back"]').getAttribute('aria-pressed') === 'true',
  }),
);
results.push(
  await scenario('finder: step 2 -> step 3 (course viewer mounts and glows)', {
    path: '/zh/find/?region=lower-back&pain=radiating-pain&step=pain',
    ready: '[data-panel="pain"]:not([hidden])',
    act: (page) => page.locator('[data-panel="pain"] [data-next]').click(),
    windowMs: 1800,
    expect: () => document.querySelector('figure.course-viewer').dataset.state === 'ready' && !document.querySelector('[data-panel="course"]').hidden,
  }),
);
results.push(
  await scenario('finder: drag the pain level slider with the body glowing', {
    path: '/zh/find/?region=lower-back&step=course',
    ready: 'figure.course-viewer[data-state="ready"]',
    act: async (page) => {
      const box = await page.locator('[data-level]').boundingBox();
      await page.mouse.move(box.x + 20, box.y + box.height / 2);
      await page.mouse.down();
      for (let i = 0; i <= 30; i++) {
        await page.mouse.move(box.x + 20 + (box.width - 40) * (i / 30), box.y + box.height / 2);
        await page.waitForTimeout(16);
      }
      await page.mouse.up();
    },
    canvas: 'figure.course-viewer canvas.gl',
    expect: () => document.querySelector('[data-level]').dataset.unset === 'false',
  }),
);
results.push(
  await scenario('finder: symptoms -> results (list re-ranked, panel enters)', {
    path: '/zh/find/?region=lower-back&step=symptoms',
    ready: '[data-panel="symptoms"]:not([hidden])',
    act: (page) => page.locator('[data-panel="symptoms"] [data-next]').click(),
    expect: () => !document.querySelector('[data-panel="results"]').hidden && document.querySelectorAll('[data-disease]:not([hidden])').length > 0,
  }),
);
results.push(
  await scenario('finder phone: pick a region, bottom sheet rises', {
    width: 390,
    height: 844,
    path: '/zh/find/',
    ready: READY,
    act: (page) => page.locator('a.region-chip[data-region="chest-center"]').click(),
    expect: () => document.querySelector('.finder').dataset.regionSheet === 'true',
  }),
);
results.push(
  await scenario('finder: drag the body round and let go', {
    path: '/zh/find/',
    ready: READY,
    act: async (page) => {
      const box = await page.locator('figure.finder-viewer canvas.gl').boundingBox();
      const y = box.y + box.height * 0.3;
      await page.mouse.move(box.x + box.width * 0.3, y);
      await page.mouse.down();
      for (let i = 1; i <= 12; i++) {
        await page.mouse.move(box.x + box.width * 0.3 + i * 15, y);
        await page.waitForTimeout(16);
      }
      await page.mouse.up();
    },
    canvas: 'figure.finder-viewer canvas.gl',
  }),
);
results.push(
  await scenario('finder phone: pull the sheet down to close it', {
    width: 390,
    height: 844,
    path: '/zh/find/?region=chest-center&step=region',
    ready: '.finder[data-region-sheet="true"]',
    act: async (page) => {
      const grip = await page.locator('.sheet-grip').boundingBox();
      const x = grip.x + grip.width / 2;
      await page.mouse.move(x, grip.y + 2);
      await page.mouse.down();
      for (let i = 1; i <= 15; i++) {
        await page.mouse.move(x, grip.y + 2 + i * 18);
        await page.waitForTimeout(16);
      }
      await page.mouse.up();
    },
    expect: () => document.querySelector('.finder').dataset.regionSheet === 'false',
  }),
);
results.push(
  await scenario('disease page: scroll to the bottom past the 3D body', {
    path: '/zh/disease/angina/',
    ready: 'figure[data-body-viewer][data-state="ready"]',
    act: async (page) => {
      for (let i = 0; i < 40; i++) {
        await page.mouse.wheel(0, 120);
        await page.waitForTimeout(25);
      }
    },
    windowMs: 1500,
    expect: () => scrollY + innerHeight >= document.documentElement.scrollHeight - 2,
  }),
);
results.push(
  await scenario('home: open and close the language menu', {
    path: '/zh/',
    act: async (page) => {
      await page.locator('#header-lang').evaluate((el) => el.previousElementSibling?.click());
      await page.waitForTimeout(400);
      if (!(await page.locator('#header-lang').evaluate((el) => el.matches(':popover-open')))) throw new Error('the language menu did not open');
      await page.keyboard.press('Escape');
    },
    expect: () => !document.querySelector('#header-lang').matches(':popover-open'),
  }),
);
await browser.close();

console.log(`origin ${origin}, CPU throttle ${throttle}x, ${headed ? 'headed' : 'headless'}`);
console.table(results);
if (jsonOut) writeFileSync(jsonOut, JSON.stringify({ origin, throttle, results }, null, 2));
