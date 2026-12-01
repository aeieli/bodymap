import { describe, expect, it } from 'vitest';
import { GAP_MS, push, readToken, selectUrls, SITE } from './baidu-push.mjs';

const entry = (path: string, lastmod: string | null) => ({ loc: `${SITE}${path}`, lastmod });

describe('selectUrls', () => {
  const entries = [entry('/zh/', null), entry('/zh/disease/a/', '2026-12-01'), entry('/zh/disease/b/', '2026-12-05'), entry('/zh/symptom/c/', '2026-11-20')];

  it('skips what was sent unless its content changed since, keeping sitemap order', () => {
    const sent = new Map([
      [`${SITE}/zh/disease/a/`, '2026-12-01'],
      [`${SITE}/zh/disease/b/`, '2026-12-01'],
    ]);
    expect(selectUrls(entries, { sent, limit: 10 }).map((e) => e.loc)).toEqual([`${SITE}/zh/`, `${SITE}/zh/disease/b/`, `${SITE}/zh/symptom/c/`]);
  });

  it('keeps to --since and --limit', () => {
    expect(selectUrls(entries, { sent: new Map(), since: '2026-12-01', limit: 2 }).map((e) => e.loc)).toEqual([`${SITE}/zh/disease/a/`, `${SITE}/zh/disease/b/`]);
    expect(selectUrls(entries, { sent: new Map(), limit: 1 })).toHaveLength(1);
  });

  it('pushes only the Chinese pages', () => {
    const mixed = [entry('/', null), entry('/disease/a/', '2026-12-01'), ...entries];
    expect(selectUrls(mixed, { sent: new Map(), limit: 10 }).map((e) => e.loc)).toEqual(entries.map((e) => e.loc));
  });
});

describe('push', () => {
  const urls = Array.from({ length: 5 }, (_, i) => `${SITE}/p${i}/`);

  function fake(responses: { status: number; json: unknown }[]) {
    const bodies: string[] = [];
    const waits: number[] = [];
    return {
      bodies,
      waits,
      post: async (body: string) => {
        bodies.push(body);
        return responses.shift()!;
      },
      wait: async (ms: number) => void waits.push(ms),
    };
  }

  it('sends at most 2000 per request, sizes the next by the quota left, waits a second between, and stops at zero', async () => {
    const many = Array.from({ length: 2500 }, (_, i) => `${SITE}/p${i}/`);
    const api = fake([
      { status: 200, json: { success: 2000, remain: 100 } },
      { status: 200, json: { success: 100, remain: 0 } },
    ]);
    const result = await push(many, api);
    expect(api.bodies.map((b) => b.split('\n').length)).toEqual([2000, 100]);
    expect(api.waits).toEqual([GAP_MS]);
    expect(result).toEqual({ sent: many.slice(0, 2100), stoppedBy: 'quota used up for today' });
  });

  it('never sends after a quota error and never retries it', async () => {
    const api = fake([{ status: 400, json: { error: 400, message: 'over quota' } }]);
    const result = await push(urls, api);
    expect(api.bodies).toHaveLength(1);
    expect(result).toEqual({ sent: [], stoppedBy: 'over quota' });
  });

  it('retries a server error twice with growing waits, then stops', async () => {
    const error = { status: 500, json: { error: 500, message: 'internal error, please try later' } };
    const api = fake([error, error, error]);
    const result = await push(urls, api);
    expect(api.bodies).toHaveLength(3);
    expect(api.waits).toEqual([GAP_MS * 2, GAP_MS * 4]);
    expect(result.stoppedBy).toBe('internal error, please try later');
  });

  it('leaves out URLs Baidu rejects', async () => {
    const api = fake([{ status: 200, json: { success: 4, remain: 5, not_valid: [urls[0]] } }]);
    expect((await push(urls, api)).sent).toEqual(urls.slice(1));
  });
});

describe('readToken', () => {
  it('accepts a 16-character token from the environment', () => {
    expect(readToken({ env: { BAIDU_PUSH_TOKEN: ' abcdEFGH12345678\n' } })).toBe('abcdEFGH12345678');
  });

  it('refuses a malformed token without repeating it', () => {
    expect(() => readToken({ env: { BAIDU_PUSH_TOKEN: 'secret-value' } })).toThrow(/^(?!.*secret-value)/);
    expect(() => readToken({ env: {} })).toThrow(/No token/);
  });
});
