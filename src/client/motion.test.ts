import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DURATION, EASE, PRESS_SCALE, RISE_PX } from './motion';

const SRC = join(import.meta.dirname, '..');
const GLOBAL_CSS = join(SRC, 'styles/global.css');
// Looping keyframes that draw a pain or a loading body are content, not interface state; they keep their own timing.
const LOOPS = new Set(['components/PainDemo.astro', 'components/BodyViewer.astro']);

function files(dir: string, test: (name: string) => boolean): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path, test);
    return test(entry.name) ? [path] : [];
  });
}

const styles = files(SRC, (name) => /\.(astro|css)$/.test(name)).filter((path) => path !== GLOBAL_CSS);
const scripts = files(join(SRC, 'client'), (name) => name.endsWith('.ts') && !name.endsWith('.test.ts') && name !== 'motion.ts');

function token(css: string, name: string): string {
  const match = new RegExp(`--${name}:\\s*([^;]+);`).exec(css);
  if (!match) throw new Error(`global.css has no --${name}`);
  return match[1]!.trim();
}

/** Every transition declaration in a file, with its value, from CSS or an Astro <style> block. */
function transitions(source: string): string[] {
  return [...source.matchAll(/(?:^|[\s;{])transition(?:-duration|-timing-function)?\s*:\s*([^;]+);/g)].map((m) => m[1]!);
}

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
    const offenders = styles.flatMap((path) =>
      transitions(readFileSync(path, 'utf8'))
        .filter((value) => /\d+m?s\b|cubic-bezier|\bease(-in|-out|-in-out)?\b|\blinear\b|\ball\b/.test(value.replace(/var\([^)]*\)|\b0s\b/g, '')))
        .map((value) => `${relative(SRC, path)}: transition ${value.replace(/\s+/g, ' ')}`),
    );
    expect(offenders).toEqual([]);
  });

  it('keyframe loops stay in the components that draw pain', () => {
    const offenders = styles
      .filter((path) => !LOOPS.has(relative(SRC, path)) && /@keyframes/.test(readFileSync(path, 'utf8')))
      .map((path) => relative(SRC, path));
    expect(offenders).toEqual([]);
  });

  it('scripts take animation timing from motion.ts', () => {
    const offenders = scripts.flatMap((path) =>
      [...readFileSync(path, 'utf8').matchAll(/\b(duration|easing)\s*:\s*(\d+|'[^']*')/g)].map((m) => `${relative(SRC, path)}: ${m[0]}`),
    );
    expect(offenders).toEqual([]);
  });
});
