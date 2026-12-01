export interface Spring {
  value: number;
  velocity: number;
}

/**
 * Advances a critically damped spring toward `target` by `dt` seconds using the closed-form solution, so it settles
 * without overshoot at any frame rate. `response` is the time constant in seconds (Apple's "response").
 */
export function stepSpring(spring: Spring, target: number, dt: number, response: number): void {
  const omega = (2 * Math.PI) / response;
  const x0 = spring.value - target;
  const k = spring.velocity + omega * x0;
  const decay = Math.exp(-omega * dt);
  spring.value = target + (x0 + k * dt) * decay;
  spring.velocity = (spring.velocity - omega * k * dt) * decay;
}

/** The goal angle equal to `goal` modulo 2π that lies closest to `current`, so the camera turns the short way. */
export function nearestAngle(current: number, goal: number): number {
  const turn = goal - current;
  return current + turn - 2 * Math.PI * Math.round(turn / (2 * Math.PI));
}

/**
 * The part of `velocity` a critically damped spring can start with, `offset` away from its target, and still arrive
 * without passing it. Moving away from the target is always fine: the spring turns round. Moving toward it faster than
 * ω·|offset| would carry it past, so that is capped.
 */
export function noOvershoot(velocity: number, offset: number, response: number): number {
  const limit = ((2 * Math.PI) / response) * Math.abs(offset);
  if (offset > 0) return Math.max(velocity, -limit);
  if (offset < 0) return Math.min(velocity, limit);
  return 0;
}
