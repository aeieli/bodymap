import { EMPTY_QUERY, type FinderQuery } from './finder';
import type { CourseAnswer } from './pain-course';
import type { Duration, Onset, RegionId } from './types';

// The symptom finder as a step flow: where it hurts, how it hurts, how bad and for how long, what else is going on,
// then results.
export const STEPS = ['region', 'pain', 'course', 'symptoms', 'results'] as const;
export type Step = (typeof STEPS)[number];

export interface FlowState extends FinderQuery {
  step: Step;
  /** The furthest step reached; editing an earlier step returns here. */
  furthest: Step;
  /**
   * Step 1 shows either the list of region names or, once a region is picked, what that region leads to. Picking closes
   * the list; "换个部位" opens it again with the pick kept.
   */
  regionList: 'open' | 'closed';
}

export type FlowAction =
  /** `offered` is the symptom list for the new region, so picks that no longer apply are dropped. */
  | { type: 'pickRegion'; region: RegionId | null; offered: readonly string[] }
  | { type: 'browseRegions' }
  /** "直接看可能的病": from step 1 straight to the results. */
  | { type: 'showResults' }
  | { type: 'togglePain'; id: string }
  | { type: 'toggleSymptom'; id: string }
  | { type: 'setEmergencySign'; marked: boolean }
  /** null is 说不清 (cannot say). */
  | { type: 'setLevel'; level: number | null }
  /** Picking the chosen onset or duration again takes it back, as null (说不清) does. */
  | { type: 'pickOnset'; onset: Onset | null }
  | { type: 'pickDuration'; duration: Duration | null }
  | { type: 'next' }
  /** "说不清，跳过": clears the current step's picks, then moves on. */
  | { type: 'skip' }
  | { type: 'edit'; step: Step };

export type StepStatus = 'done' | 'active' | 'upcoming';

export const stepIndex = (step: Step): number => STEPS.indexOf(step);
const later = (a: Step, b: Step): Step => (stepIndex(a) >= stepIndex(b) ? a : b);
const toggle = (list: readonly string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

/** A skipped course answer is an absent key, never undefined, so it stays out of the URL and the ranking alike. */
function answer<K extends keyof CourseAnswer>(state: FlowState, key: K, value: CourseAnswer[K] | null): FlowState {
  const { [key]: _dropped, ...rest } = state;
  return value === null || value === undefined ? (rest as FlowState) : { ...state, [key]: value };
}

export function isStep(value: string | null): value is Step {
  return value !== null && (STEPS as readonly string[]).includes(value);
}

/**
 * The state a finder URL opens on. An explicit step opens that step; picks without a step (a link from a disease page
 * or the home page) open on the results with every step done; nothing opens step 1.
 */
export function initialFlow(query: FinderQuery, step: Step | null = null): FlowState {
  const picked = hasPicks(query);
  const opening: Step = step ?? (picked ? 'results' : 'region');
  return { ...query, step: opening, furthest: picked && !step ? 'results' : opening, regionList: query.region ? 'closed' : 'open' };
}

function advance(state: FlowState): FlowState {
  const following = STEPS[Math.min(stepIndex(state.step) + 1, STEPS.length - 1)]!;
  const step = stepIndex(state.furthest) > stepIndex(state.step) ? state.furthest : following;
  return { ...state, step, furthest: later(state.furthest, step) };
}

export function flowReducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'pickRegion': {
      const offered = new Set(action.offered);
      return {
        ...state,
        region: action.region,
        symptoms: state.symptoms.filter((id) => offered.has(id)),
        regionList: action.region ? 'closed' : 'open',
      };
    }
    case 'browseRegions':
      return { ...state, regionList: 'open' };
    case 'showResults':
      return { ...state, step: 'results', furthest: 'results' };
    case 'togglePain':
      return { ...state, painTypes: toggle(state.painTypes, action.id) };
    case 'setEmergencySign': {
      const { emergencySign, ...rest } = state;
      return action.marked ? { ...rest, emergencySign: true } : rest;
    }
    case 'toggleSymptom':
      return { ...state, symptoms: toggle(state.symptoms, action.id) };
    case 'setLevel':
      return answer(state, 'level', action.level);
    case 'pickOnset':
      return answer(state, 'onset', action.onset === state.onset ? null : action.onset);
    case 'pickDuration':
      return answer(state, 'duration', action.duration === state.duration ? null : action.duration);
    case 'next':
      return advance(state);
    case 'skip': {
      const cleared: Record<Step, (s: FlowState) => FlowState> = {
        region: (s) => ({ ...s, region: EMPTY_QUERY.region }),
        pain: (s) => ({ ...s, painTypes: [] }),
        course: (s) => answer(answer(answer(s, 'level', null), 'onset', null), 'duration', null),
        symptoms: ({ emergencySign, ...s }) => ({ ...s, symptoms: [] }),
        results: (s) => s,
      };
      return advance(cleared[state.step](state));
    }
    case 'edit':
      return stepIndex(action.step) <= stepIndex(state.furthest) ? { ...state, step: action.step } : state;
  }
}

export function stepStatus(state: FlowState, step: Step): StepStatus {
  if (step === state.step) return 'active';
  return stepIndex(step) <= stepIndex(state.furthest) ? 'done' : 'upcoming';
}

export function hasPicks(state: FinderQuery): boolean {
  return Boolean(state.emergencySign) || state.region !== null || state.painTypes.length > 0 || state.symptoms.length > 0;
}
