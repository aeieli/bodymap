import type { CareProfile } from '../domain/care';
import type { Disease } from '../domain/types';

export function careDetails(d: Disease, profile: CareProfile): string[] {
  const [start, ...following] = d.care.steps;
  return [
    `${profile.labels.start}: ${start!.label} · ${d.care.timeframe}`,
    ...(following.length ? [`${profile.labels.specialties}: ${following.map((s) => s.label).join(' → ')}`] : []),
  ];
}

/** Keep each condition attached to its own route and put emergency actions first. */
export function routesFor(diseases: readonly Disease[]) {
  return [...diseases].sort((a, b) => Number(b.urgency === 'emergency') - Number(a.urgency === 'emergency'));
}

export function finderCare(d: Disease) {
  const steps = d.care.distinctRoles ? d.care.steps : d.care.steps.slice(0, 2);
  return steps.map((step) => step.label).join(d.care.distinctRoles ? ' → ' : ' · ');
}
