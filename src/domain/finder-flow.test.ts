import { describe, expect, it } from 'vitest';
import { EMPTY_QUERY } from './finder';
import { flowReducer, initialFlow, stepStatus, type FlowAction, type FlowState } from './finder-flow';

const run = (state: FlowState, ...actions: FlowAction[]) => actions.reduce(flowReducer, state);
const start = initialFlow(EMPTY_QUERY);

describe('finder flow', () => {
  it('opens on step 1 with nothing picked, and on results when a link carries picks', () => {
    expect(start).toMatchObject({ step: 'region', furthest: 'region' });
    expect(initialFlow({ ...EMPTY_QUERY, region: 'rlq', painTypes: ['colic'] })).toMatchObject({ step: 'results', furthest: 'results' });
    expect(initialFlow({ ...EMPTY_QUERY, region: 'rlq' }, 'pain')).toMatchObject({ step: 'pain', furthest: 'pain' });
  });

  it('walks region, pain, symptoms, results in order', () => {
    const steps: string[] = [];
    let state = run(start, { type: 'pickRegion', region: 'rlq', offered: [] });
    for (let i = 0; i < 3; i++) {
      state = flowReducer(state, { type: 'next' });
      steps.push(state.step);
    }
    expect(steps).toEqual(['pain', 'symptoms', 'results']);
    expect(flowReducer(state, { type: 'next' }).step).toBe('results');
  });

  it('returns to the results after editing step 1, keeping the later picks that still apply', () => {
    const done = run(
      start,
      { type: 'pickRegion', region: 'rlq', offered: ['fever', 'diarrhea'] },
      { type: 'next' },
      { type: 'togglePain', id: 'colic' },
      { type: 'next' },
      { type: 'toggleSymptom', id: 'fever' },
      { type: 'toggleSymptom', id: 'diarrhea' },
      { type: 'next' },
    );
    const edited = run(done, { type: 'edit', step: 'region' }, { type: 'pickRegion', region: 'flank-l', offered: ['fever'] });
    expect(edited).toMatchObject({ step: 'region', region: 'flank-l', painTypes: ['colic'], symptoms: ['fever'] });
    expect(flowReducer(edited, { type: 'next' }).step).toBe('results');
  });

  it('skips a step by clearing its picks', () => {
    const atPain = run(start, { type: 'next' }, { type: 'togglePain', id: 'colic' });
    expect(flowReducer(atPain, { type: 'skip' })).toMatchObject({ step: 'symptoms', painTypes: [] });
    const atSymptoms = run(atPain, { type: 'next' }, { type: 'toggleSymptom', id: 'fever' }, { type: 'skip' });
    expect(atSymptoms).toMatchObject({ step: 'results', symptoms: [], painTypes: ['colic'] });
  });

  it('cannot jump ahead to a step not yet reached', () => {
    expect(flowReducer(start, { type: 'edit', step: 'results' })).toBe(start);
  });

  it('shows finished steps as done, the open one as active, the rest as upcoming', () => {
    const atSymptoms = run(start, { type: 'next' }, { type: 'next' });
    expect((['region', 'pain', 'symptoms', 'results'] as const).map((s) => stepStatus(atSymptoms, s))).toEqual(['done', 'done', 'active', 'upcoming']);
    const editing = flowReducer(run(atSymptoms, { type: 'next' }), { type: 'edit', step: 'pain' });
    expect(stepStatus(editing, 'results')).toBe('done');
    expect(stepStatus(editing, 'pain')).toBe('active');
  });
});
