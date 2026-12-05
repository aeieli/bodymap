import type { CareProfile } from '../domain/care';
import type { Disease } from '../domain/types';

export function hasDetailedCare(disease: Disease) {
  return Boolean(disease.conditionalCare) || disease.care.distinctRoles;
}

export function careDetails(disease: Disease, profile: CareProfile): string[] {
  const details = (care: Disease['care']) => {
    const [start, ...following] = care.steps;
    return [
      `${profile.labels.start}: ${start!.label} · ${care.timeframe}`,
      ...(following.length ? [`${profile.labels.specialties}: ${following.map((step) => step.label).join(' → ')}`] : []),
    ];
  };
  return disease.conditionalCare?.map(({ condition, care }) => [condition, ...details(care)].join(' · ')) ?? details(disease.care);
}

/** Keep each condition attached to its own route and put emergency actions first. */
export function routesFor(diseases: readonly Disease[]) {
  return [...diseases].sort((a, b) => Number(b.urgency === 'emergency') - Number(a.urgency === 'emergency'));
}

export function careSummary(disease: Disease) {
  const chain = (care: Disease['care']) => care.steps.map((step) => step.label).join(' → ');
  return disease.conditionalCare?.map(({ condition, care }) => [condition, chain(care), care.timeframe].join(' · ')).join(' / ') ?? chain(disease.care);
}

export function finderCare(disease: Disease) {
  return hasDetailedCare(disease) ? careSummary(disease) : disease.care.steps.slice(0, 2).map((step) => step.label).join(' · ');
}
