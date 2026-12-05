import type { Locale } from '../i18n/locales';
import { hospitalTeam } from '../i18n/hospital-team.ts';
import { z } from 'zod';
import { DEPARTMENT_IDS, type DepartmentId } from './departments.ts';
import { URGENCIES } from './types.ts';

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
export const DepartmentIdSchema = z.enum(DEPARTMENT_IDS, {
  error: (issue) => `Unknown department id ${JSON.stringify(issue.input)}`,
});

export const CareProfileSchema = z.strictObject({
  country: text,
  guidance: text.includes('{country}'),
  emergencyNumber: text,
  urgency: z.record(z.enum(URGENCIES), text),
  adviceLine: text.optional(),
  departmentLabels: z.record(DepartmentIdSchema, text),
  unavailableDepartments: z.array(DepartmentIdSchema),
  services: z.record(id, z.strictObject({
    label: text,
    department: DepartmentIdSchema.optional(),
    number: z.enum(['emergency', 'advice']).optional(),
  })),
  copy: z.strictObject({
    footer: text, urgentAction: text, directoryIntro: text, routeHelp: text,
    organization: z.strictObject({ lead: z.string().min(1), text }),
  }),
  labels: z.strictObject({ start: text, specialties: text, direct: text, referral: text, unavailable: text }),
}).superRefine((profile, ctx) => {
  for (const [key, service] of Object.entries(profile.services)) {
    if (service.department && profile.unavailableDepartments.includes(service.department)) {
      ctx.addIssue({ code: 'custom', path: ['services', key], message: `Unavailable department "${service.department}"` });
    }
    if (service.number === 'advice' && !profile.adviceLine) {
      ctx.addIssue({ code: 'custom', path: ['services', key], message: 'An advice service needs an adviceLine' });
    }
  }
});
export type CareProfile = z.infer<typeof CareProfileSchema>;
export const CareRouteSchema = z.strictObject({
  urgency: z.enum(URGENCIES),
  timeframe: text.optional(),
  first: z.union([z.strictObject({ department: DepartmentIdSchema }), z.strictObject({ service: id })]),
  specialties: z.array(z.strictObject({ department: DepartmentIdSchema, access: z.enum(['referral', 'direct']) })),
});
export type CareRoute = z.infer<typeof CareRouteSchema>;

export interface CareStep {
  label: string;
  department?: DepartmentId;
}

/** Resolve the route once, before building any pages or reverse indexes. */
export function resolveCare(route: CareRoute, profile: CareProfile, locale: Locale) {
  const { first, specialties, urgency } = route;
  let start: CareStep;
  let emergency: boolean;
  if ('service' in first) {
    const service = profile.services[first.service];
    if (!service) throw new Error(`Unknown care service "${first.service}"`);
    const number = service.number === 'emergency' ? profile.emergencyNumber : service.number === 'advice' ? profile.adviceLine : undefined;
    start = { department: service.department, label: number ? `${service.label} (${number})` : service.label };
    emergency = service.number === 'emergency' || service.department === 'emergency';
  } else {
    start = { department: first.department, label: profile.departmentLabels[first.department] };
    emergency = first.department === 'emergency';
  }
  if (emergency !== (urgency === 'emergency')) {
    throw new Error(`urgency "${urgency}" ${emergency ? 'must not' : 'must'} send people to the emergency department first or call an emergency service`);
  }
  const distinctRoles = (emergency && specialties.length > 0) || Boolean(route.timeframe) || 'service' in first || specialties.some((s) => s.access === 'referral');
  const following = specialties.map(({ department, access }) => ({
    department,
    label: distinctRoles ? `${profile.departmentLabels[department]} (${emergency ? hospitalTeam[locale] : profile.labels[access]})` : profile.departmentLabels[department],
  }));
  const steps = [start, ...following];
  const departments = steps.flatMap((step) => step.department ? [step.department] : []);
  for (const department of departments) {
    if (profile.unavailableDepartments.includes(department)) throw new Error(`Unavailable department "${department}"`);
  }
  if (new Set(departments).size !== departments.length) throw new Error('Duplicate department in care route');
  return { urgency, departments, care: { distinctRoles, steps, timeframe: route.timeframe ?? profile.urgency[urgency] } };
}
