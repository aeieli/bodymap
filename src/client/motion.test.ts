import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DURATION, EASE, PRESS_SCALE, RISE_PX } from './motion';

const SRC = join(import.meta.dirname, '..');
const GLOBAL_CSS = join(SRC, 'styles/global.css');
// Looping keyframes that draw a pain or a loading body are content, not interface state; they keep their own timing.
const LOOPS: Readonly<Record<string, readonly string[]>> = {
  'components/PainDemo.astro': ['colic', 'travel', 'shift', 'press', 'burst', 'glow', 'flick', 'squeeze', 'swell', 'beat', 'zap', 'tear', 'spread'],
  'components/BodyViewer.astro': ['breathe'],
};

function files(dir: string, test: (name: string) => boolean): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path, test);
    return test(entry.name) ? [path] : [];
  });
}

const styles = files(SRC, (name) => /\.(astro|css)$/.test(name));
// Client modules and the <script> blocks of Astro files.
const scripts = [
  ...files(join(SRC, 'client'), (name) => name.endsWith('.ts') && !name.endsWith('.test.ts') && name !== 'motion.ts').map((path) => ({
    path,
    code: readFileSync(path, 'utf8'),
  })),
  ...styles
    .filter((path) => path.endsWith('.astro'))
    .map((path) => ({ path, code: [...readFileSync(path, 'utf8').matchAll(/<script(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n') })),
];

function token(css: string, name: string): string {
  const match = new RegExp(`--${name}:\\s*([^;]+);`).exec(css);
  if (!match) throw new Error(`global.css has no --${name}`);
  return match[1]!.trim();
}

/** Every transition or animation timing declaration in a file, from CSS or an Astro <style> block. */
function timings(source: string, property: 'transition' | 'animation'): string[] {
  const pattern = new RegExp(`(?:^|[\\s;{])${property}(?:-duration|-timing-function)?\\s*:\\s*([^;]+);`, 'g');
  return [...source.matchAll(pattern)].map((m) => m[1]!);
}

/** A value still naming its own timing once the token references are taken out (a var() fallback is kept and checked). */
const ownTiming = (value: string) =>
  /\d+m?s\b|cubic-bezier|steps\(|\bease(-in|-out|-in-out)?\b|\blinear\b|\ball\b/.test(value.replace(/var\(--[\w-]+\)|\b0(?:\.0*1)?m?s\b/g, ''));

describe('motion tokens', () => {
  const css = readFileSync(GLOBAL_CSS, 'utf8');

  it('global.css and motion.ts give the same durations, curves, distance and press scale', () => {
    expect(token(css, 'dur-fast')).toBe(`${DURATION.fast}ms`);
    expect(token(css, 'dur-base')).toBe(`${DURATION.base}ms`);
    expect(token(css, 'dur-slow')).toBe(`${DURATION.slow}ms`);
    expect(token(css, 'ease-out')).toBe(EASE.out);
    expect(token(css, 'ease-in-out')).toBe(EASE.inOut);
    expect(token(css, 'ease-sheet')).toBe(EASE.sheet);
    expect(token(css, 'rise')).toBe(`${RISE_PX}px`);
    expect(token(css, 'press')).toBe(String(PRESS_SCALE));
  });

  it('no stylesheet writes its own transition duration or curve', () => {
    const offenders = styles.flatMap((path) => {
      const source = readFileSync(path, 'utf8');
      const loops = LOOPS[relative(SRC, path)] !== undefined;
      return [...timings(source, 'transition'), ...(loops ? [] : timings(source, 'animation'))]
        .filter(ownTiming)
        .map((value) => `${relative(SRC, path)}: ${value.replace(/\s+/g, ' ')}`);
    });
    expect(offenders).toEqual([]);
  });

  it('keyframe loops are only the pain drawings and the loading body', () => {
    const offenders = styles.flatMap((path) => {
      const allowed = LOOPS[relative(SRC, path)] ?? [];
      return [...readFileSync(path, 'utf8').matchAll(/@keyframes\s+([\w-]+)/g)]
        .map((m) => m[1]!)
        .filter((name) => !allowed.includes(name))
        .map((name) => `${relative(SRC, path)}: @keyframes ${name}`);
    });
    expect(offenders).toEqual([]);
  });

  it('scripts take animation timing from motion.ts', () => {
    const named = /\b(duration|easing)\s*:\s*(\d+|'[^']*'|"[^"]*")/g;
    const positional = /\.animate\([^;]*?\],\s*\d+/g;
    const offenders = scripts.flatMap(({ path, code }) =>
      [...code.matchAll(named), ...code.matchAll(positional)].map((m) => `${relative(SRC, path)}: ${m[0].slice(-40)}`),
    );
    expect(offenders).toEqual([]);
  });
});
