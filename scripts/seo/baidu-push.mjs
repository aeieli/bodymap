// Submits page URLs to Baidu's 普通收录 API (data.zz.baidu.com/urls). Only the site owner runs this, after building.
//
//   node scripts/seo/baidu-push.mjs                      # dry run: shows what would be sent, sends nothing
//   node scripts/seo/baidu-push.mjs --send --token-file ~/.config/bodymap/baidu-token --limit 7
//   BAIDU_PUSH_TOKEN=… node scripts/seo/baidu-push.mjs --send --since 2026-12-01
//
// URLs come from dist/sitemap*.xml, Chinese pages (/zh/) only. URLs already in the sent log (.seo/baidu-sent.tsv) are skipped unless their lastmod
// is newer than when they were sent, because Baidu counts resubmitted links against the quota and may cut it.
// Limits (ziyuan.baidu.com 普通收录 API docs): at most 2000 URLs per request; the daily quota differs per site and the
// API returns what is left as `remain`. This script sends one request per second, stops at once on "over quota", a bad
// token or an unverified site, and retries only a 500 error, twice. The token is never printed or written anywhere.
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

export const SITE = 'https://bodymap.safafish.com';
const ENDPOINT = 'http://data.zz.baidu.com/urls';
const MAX_PER_REQUEST = 2000;
export const GAP_MS = 1000;
// Baidu serves Chinese searchers, so only the Simplified Chinese pages are pushed; English and other languages are not.
export const BAIDU_PREFIX = '/zh/';
// New sites usually start with a quota of 10 a day; leave room for the pages published later that day.
const DEFAULT_LIMIT = 7;

/** [{ loc, lastmod }] from the sitemaps that dist/sitemap.xml lists, in its order: home and directories first. */
function readSitemaps(dist) {
  const index = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  return [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].flatMap(([, child]) =>
    [...readFileSync(join(dist, child.replace(SITE, '')), 'utf8').matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map(
      ([, loc, lastmod]) => ({ loc, lastmod: lastmod ?? null }),
    ),
  );
}

/** The sent log: url -> the lastmod it had when sent ('' when it had none). */
function readSentLog(file) {
  if (!existsSync(file)) return new Map();
  return new Map(
    readFileSync(file, 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        const [url, lastmod] = line.split('\t');
        return [url, lastmod];
      }),
  );
}

/**
 * The URLs to send, in sitemap order: not yet sent or changed since they were sent, and changed on or after `since`.
 * @param {{ loc: string; lastmod: string | null }[]} entries
 * @param {{ sent: Map<string, string>; since?: string | null; limit: number }} options
 */
export function selectUrls(entries, { sent, since = null, limit }) {
  return entries
    .filter(({ loc }) => loc.startsWith(`${SITE}${BAIDU_PREFIX}`))
    .filter(({ lastmod }) => since === null || (lastmod !== null && lastmod >= since))
    .filter(({ loc, lastmod }) => !sent.has(loc) || (lastmod ?? '') > sent.get(loc))
    .slice(0, limit);
}

/** @param {{ tokenFile?: string; env: Record<string, string | undefined> }} source */
export function readToken({ tokenFile, env }) {
  const raw = tokenFile ? readFileSync(tokenFile, 'utf8') : env.BAIDU_PUSH_TOKEN;
  const token = raw?.trim();
  if (!token) throw new Error('No token: pass --token-file <path> or set BAIDU_PUSH_TOKEN.');
  if (!/^[A-Za-z0-9]{16}$/.test(token)) throw new Error('The token should be 16 letters and digits; check the file or variable (the token is not shown).');
  return token;
}

/** Sends `urls` in paced batches. `post(body)` returns { status, json }; `wait(ms)` sleeps. Returns what happened. */
export async function push(urls, { post, wait, log = () => {} }) {
  const sent = [];
  let remain = Infinity;
  let left = [...urls];
  for (let request = 0; left.length && remain > 0; request++) {
    if (request > 0) await wait(GAP_MS);
    const batch = left.slice(0, Math.min(MAX_PER_REQUEST, remain));
    let response;
    for (let attempt = 0; ; attempt++) {
      response = await post(batch.join('\n'));
      if (response.status !== 500 || attempt === 2) break;
      await wait(GAP_MS * 2 ** (attempt + 1));
    }
    const { status, json } = response;
    if (status !== 200) {
      const message = json?.message ?? `HTTP ${status}`;
      log(`Baidu refused the request (${message}); stopping.`);
      return { sent, stoppedBy: message };
    }
    const rejected = new Set([...(json.not_same_site ?? []), ...(json.not_valid ?? [])]);
    sent.push(...batch.filter((url) => !rejected.has(url)));
    if (rejected.size) log(`Baidu rejected ${rejected.size}: ${[...rejected].join(' ')}`);
    remain = json.remain;
    log(`sent ${json.success} of ${batch.length}; ${remain} left in today's quota`);
    left = left.slice(batch.length);
  }
  return { sent, stoppedBy: left.length ? 'quota used up for today' : null };
}

async function main() {
  const ROOT = resolve(import.meta.dirname, '../..');
  const { values } = parseArgs({
    options: {
      send: { type: 'boolean', default: false },
      'token-file': { type: 'string' },
      since: { type: 'string' },
      limit: { type: 'string', default: String(DEFAULT_LIMIT) },
      dist: { type: 'string', default: join(ROOT, 'dist') },
      'sent-log': { type: 'string', default: join(ROOT, '.seo', 'baidu-sent.tsv') },
    },
  });
  const limit = Number(values.limit);
  if (!Number.isInteger(limit) || limit < 1) throw new Error('--limit must be a positive whole number');
  if (values.since && !/^\d{4}-\d{2}-\d{2}$/.test(values.since)) throw new Error('--since must be YYYY-MM-DD');
  if (!existsSync(join(values.dist, 'sitemap.xml'))) throw new Error(`No sitemap in ${values.dist}; run npm run build first.`);

  const entries = readSitemaps(values.dist);
  const sentLog = readSentLog(values['sent-log']);
  const urls = selectUrls(entries, { sent: sentLog, since: values.since ?? null, limit });
  console.log(`${entries.length} URLs in the sitemaps, ${sentLog.size} already sent, ${urls.length} selected (limit ${limit}).`);
  for (const url of urls) console.log(`  ${url.loc}${url.lastmod ? `  ${url.lastmod}` : ''}`);
  if (!values.send) {
    console.log(`Dry run: nothing sent. Add --send and a token to submit to ${ENDPOINT}?site=${SITE}&token=<hidden>.`);
    return;
  }
  if (!urls.length) return;

  const token = readToken({ tokenFile: values['token-file'], env: process.env });
  const endpoint = `${ENDPOINT}?site=${encodeURIComponent(SITE)}&token=${token}`;
  const lastmods = new Map(urls.map((u) => [u.loc, u.lastmod ?? '']));
  const result = await push(
    urls.map((u) => u.loc),
    {
      post: async (body) => {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body });
        return { status: response.status, json: await response.json().catch(() => null) };
      },
      wait: (ms) => new Promise((done) => setTimeout(done, ms)),
      log: (line) => console.log(line),
    },
  );
  mkdirSync(dirname(values['sent-log']), { recursive: true });
  const today = new Date().toISOString().slice(0, 10);
  for (const url of result.sent) appendFileSync(values['sent-log'], `${url}\t${lastmods.get(url)}\t${today}\n`);
  console.log(`Done: ${result.sent.length} sent${result.stoppedBy ? `, stopped: ${result.stoppedBy}` : ''}. Log: ${values['sent-log']}`);
  if (result.stoppedBy && result.stoppedBy !== 'quota used up for today') process.exitCode = 1;
}

if (import.meta.main) await main();
