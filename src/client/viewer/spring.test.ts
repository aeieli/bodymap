import { describe, expect, it } from 'vitest';
import { nearestAngle, stepSpring, type Spring } from './spring';

function run(spring: Spring, target: number, seconds: number, dt: number): number[] {
  const values: number[] = [];
  for (let t = 0; t < seconds; t += dt) {
    stepSpring(spring, target, dt, 0.5);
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
