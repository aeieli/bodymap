import { describe, expect, it } from 'vitest';
import { nearestAngle, noOvershoot, stepSpring, type Spring } from './spring';

function run(spring: Spring, target: number, seconds: number, dt: number, response = 0.5): number[] {
  const values: number[] = [];
  for (let t = 0; t < seconds; t += dt) {
    stepSpring(spring, target, dt, response);
    values.push(spring.value);
  }
  return values;
}

describe('stepSpring', () => {
  it('settles on the target without overshoot', () => {
    const values = run({ value: 0, velocity: 0 }, 1, 2, 1 / 60);
    expect(values.every((v) => v <= 1 + 1e-9)).toBe(true);
    expect(values.at(-1)).toBeCloseTo(1, 4);
  });

  it('gives the same path at 30 and 120 frames per second', () => {
    const slow = { value: 0, velocity: 0 };
    const fast = { value: 0, velocity: 0 };
    run(slow, 1, 0.3, 1 / 30);
    run(fast, 1, 0.3, 1 / 120);
    expect(slow.value).toBeCloseTo(fast.value, 6);
  });

  it('starts from the current velocity when retargeted mid-flight', () => {
    const spring = { value: 0, velocity: 0 };
    run(spring, 1, 0.1, 1 / 60);
    const before = spring.value;
    expect(spring.velocity).toBeGreaterThan(0);
    stepSpring(spring, -1, 1 / 60, 0.5);
    expect(spring.value).toBeGreaterThan(before);
  });
});

describe('nearestAngle', () => {
  it('turns the short way across ±π', () => {
    expect(nearestAngle(3, -3)).toBeCloseTo(-3 + 2 * Math.PI, 10);
    expect(nearestAngle(0.1, Math.PI / 2)).toBeCloseTo(Math.PI / 2, 10);
    expect(nearestAngle(4 * Math.PI, 0)).toBeCloseTo(4 * Math.PI, 10);
  });
});

describe('noOvershoot', () => {
  const crosses = (offset: number, velocity: number) => {
    const s: Spring = { value: offset, velocity: noOvershoot(velocity, offset, 0.45) };
    return run(s, 0, 2, 1 / 120, 0.45).some((v) => Math.sign(v) === -Math.sign(offset) && Math.abs(v) > 1e-6);
  };

  it('caps a fast spin toward the target so the turn stops at its view', () => {
    expect(crosses(1, -50)).toBe(false);
    expect(crosses(-1, 50)).toBe(false);
    expect(noOvershoot(-50, 1, 0.45)).toBeCloseTo(-(2 * Math.PI) / 0.45, 6);
  });

  it('keeps a slow spin toward the target and any spin away from it', () => {
    expect(noOvershoot(-2, 1, 0.45)).toBe(-2);
    expect(noOvershoot(5, 1, 0.45)).toBe(5);
    expect(crosses(1, 5)).toBe(false);
  });

  it('starts from rest when already on the target', () => {
    expect(noOvershoot(3, 0, 0.45)).toBe(0);
  });
});
