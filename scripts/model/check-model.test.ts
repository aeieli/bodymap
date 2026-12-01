import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

const runCheck = (...args: string[]) =>
  spawnSync(process.execPath, ['scripts/model/check-model.mjs', ...args], { encoding: 'utf8' });

describe('check:model', () => {
  it('passes on the shipped model, binding and anchors', () => {
    const result = runCheck();
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
  });

  it('fails and names the node when the binding points at a node the model does not have', () => {
    const result = runCheck('--binding', 'scripts/model/fixtures/broken-binding.json');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('region-binding rlq: caecum is not in model-index.json');
    expect(result.stderr).not.toContain('vermiform_appendix');
  });

  it('fails when an anchor floats more than 2 cm off the skin', () => {
    const result = runCheck('--anchors', 'scripts/model/fixtures/floating-anchors.json');
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/anchor rlq is \d+\.\d cm from the nearest skin vertex/);
  });
});
