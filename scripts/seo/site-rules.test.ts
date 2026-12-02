import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { CONTENT_SOURCE_LOCALE, DEFAULT_LOCALE, ENABLED_LOCALES, LOCALES, alternates, localePath, splitLocale } from '../../src/i18n/locales';
import { checkSite } from './site-rules.mjs';

const SITE = 'https://example.test';

interface Page {
  title: string;
  description: string;
  canonical?: string | null;
  h1s?: string[];
  links?: string[];
  body?: string;
  jsonLd?: string | null;
  noindex?: boolean;
  lang?: string;
  alternates?: string;
}

// Descriptions long enough for each language's floor, made unique by their key.
const words = (key: string) => `${key}：这是一段用来测试的页面描述，写清楚这一页讲什么、适合谁看、能在页面上找到哪些内容，长度落在搜索结果能够完整显示出来的范围之内，不长也不短。`;
const english = (key: string) =>
  `${key}: a page description written for this test, saying what the page covers, who it is for and what readers find on it, long enough for search results.`;

const HOMES = ENABLED_LOCALES.map((code) => localePath(code, '/'));

function jsonLd(route: string): string {
  const url = `${SITE}${route}`;
  const page = { '@type': 'WebPage', url };
  const home = `${SITE}${localePath(splitLocale(route).locale, '/')}`;
  const graph = HOMES.includes(route)
    ? [page, { '@type': 'WebSite' }, { '@type': 'Organization' }]
    : [page, { '@type': 'BreadcrumbList', itemListElement: [{ item: home }, { item: url }] }];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function alternateLinks(route: string): string {
  return alternates(splitLocale(route).path)
    .map(({ hreflang, path }) => `<link rel="alternate" hreflang="${hreflang}" href="${SITE}${path}" />`)
    .join('\n');
}

function html(route: string, page: Page): string {
  const canonical = page.canonical === undefined ? `${SITE}${route}` : page.canonical;
  const ld = page.jsonLd === undefined ? jsonLd(route) : page.jsonLd;
  const { locale, path } = splitLocale(route);
  const info = LOCALES[locale];
  const suffix = HOMES.includes(route) ? '' : ` · ${info.siteName}`;
  const switcher = ENABLED_LOCALES.filter((code) => code !== locale)
    .map((code) => `<a href="${localePath(code, path)}" hreflang="${LOCALES[code].tag}">${LOCALES[code].native}</a>`);
  return `<!doctype html><html lang="${page.lang ?? info.tag}"><head>
<title>${page.title}${suffix}</title>
<meta name="description" content="${page.description}" />
${canonical ? `<link rel="canonical" href="${canonical}" />` : ''}
${page.alternates ?? (route.startsWith('/dev/') ? '' : alternateLinks(route))}
<meta name="applicable-device" content="pc,mobile" />
${page.noindex ? '<meta name="robots" content="noindex, nofollow" />' : ''}
<meta property="og:title" content="t" /><meta property="og:description" content="d" />
<meta property="og:url" content="${SITE}${route}" /><meta property="og:image" content="${SITE}/og.png" />
<meta name="twitter:card" content="summary_large_image" />
${ld === null ? '' : `<script type="application/ld+json">${ld}</script>`}
</head><body>
${(page.h1s ?? [page.title]).map((h) => `<h1>${h}</h1>`).join('')}
${(page.links ?? []).map((href) => `<a href="${href}">Go to ${href}</a>`).join('')}
${switcher.join('')}
${page.body ?? ''}
</body></html>`;
}

/** In each enabled language, home links to a list and the list links to two leaves. */
function goodSite(): Record<string, Page> {
  const site: Record<string, Page> = {
    '/': { title: 'Home', description: english('Home'), links: ['/list/'] },
    '/list/': { title: 'List', description: english('List'), links: ['/list/a/', '/list/b/'] },
    '/list/a/': { title: 'Page A', description: english('Page A'), links: ['/list/', '/og.png'], body: '<img src="/og.png" alt="A picture" />' },
    '/list/b/': { title: 'Page B', description: english('Page B'), links: ['/list/'] },
    '/zh/': { title: '首页', description: words('首页'), links: ['/zh/list/'] },
    '/zh/list/': { title: '列表', description: words('列表'), links: ['/zh/list/a/', '/zh/list/b/'] },
    '/zh/list/a/': { title: '甲页', description: words('甲'), links: ['/zh/list/', '/og.png'], body: '<img src="/og.png" alt="甲的图" />' },
    '/zh/list/b/': { title: '乙页', description: words('乙'), links: ['/zh/list/'] },
    '/dev/tool/': { title: 'Tool', description: english('Tool'), noindex: true },
  };
  for (const code of ENABLED_LOCALES) {
    if (code === DEFAULT_LOCALE || code === CONTENT_SOURCE_LOCALE) continue;
    const { min, max } = LOCALES[code].description;
    for (const path of ['/', '/list/', '/list/a/', '/list/b/']) {
      const page = site[path]!;
      const key = `${code} ${page.title}`;
      site[localePath(code, path)] = {
        ...page,
        title: key,
        description: (min > 100 ? english(key) : words(key)).slice(0, max),
        links: page.links?.map((href) => href.endsWith('/') ? localePath(code, href) : href),
      };
    }
  }
  return site;
}

let dist = '';
afterEach(() => rmSync(dist, { recursive: true, force: true }));

function build(pages: Record<string, Page>, sitemap = Object.keys(pages).filter((r) => !r.startsWith('/dev/'))): string[] {
  dist = mkdtempSync(join(tmpdir(), 'site-rules-'));
  const write = (path: string, body: string) => {
    mkdirSync(dirname(join(dist, path)), { recursive: true });
    writeFileSync(join(dist, path), body);
  };
  for (const [route, page] of Object.entries(pages)) write(`${route}index.html`, html(route, page));
  write('og.png', 'png');
  write('sitemap.xml', `<sitemapindex><sitemap><loc>${SITE}/sitemap-pages.xml</loc></sitemap></sitemapindex>`);
  write('sitemap-pages.xml', `<urlset>${sitemap.map((r) => `<url><loc>${SITE}${r}</loc></url>`).join('')}</urlset>`);
  return checkSite(dist, { site: SITE }).problems;
}

describe('check:pages rules', () => {
  it('pass a site that follows every rule', () => {
    expect(build(goodSite())).toEqual([]);
  });

  const broken: [string, (site: Record<string, Page>) => string[] | void, RegExp][] = [
    ['duplicate titles', (s) => void (s['/zh/list/b/']!.title = '甲页'), /\/zh\/list\/b\/: same title as \/zh\/list\/a\//],
    ['duplicate descriptions', (s) => void (s['/zh/list/b/']!.description = words('甲')), /\/zh\/list\/b\/: same description as \/zh\/list\/a\//],
    ['a Chinese title over 30 characters', (s) => void (s['/zh/list/a/']!.title = '一'.repeat(31)), /title .* is 31 characters/],
    ['an English title over 60 characters', (s) => void (s['/list/a/']!.title = 'a'.repeat(61)), /title .* is 61 characters/],
    ['a Chinese description under 70 characters', (s) => void (s['/zh/list/a/']!.description = '太短了'), /description is 3 characters/],
    ['an English description under 110 characters', (s) => void (s['/list/a/']!.description = 'a'.repeat(100)), /description is 100 characters, outside 110-160/],
    ['a Chinese description over 120 characters', (s) => void (s['/zh/list/a/']!.description = '长'.repeat(121)), /description is 121 characters/],
    ['a wrong html lang', (s) => void (s['/zh/list/a/']!.lang = 'en'), /\/zh\/list\/a\/: html lang is en, not zh-CN/],
    ['missing hreflang links', (s) => void (s['/list/a/']!.alternates = ''), /\/list\/a\/: hreflang links are missing/],
    ['hreflang that points elsewhere', (s) => void (s['/zh/list/a/']!.alternates = alternateLinks('/zh/list/b/')), /\/zh\/list\/a\/: hreflang links are/],
    ['a version that does not link back', (s) => void (s['/zh/list/b/']!.alternates = alternateLinks('/zh/list/a/')), /\/list\/b\/: \/zh\/list\/b\/ does not link back/],
    ['a link into another language', (s) => void s['/zh/list/a/']!.links!.push('/list/b/'), /\/zh\/list\/a\/: links to \/list\/b\/, a page in another language/],
    ['generic English link text', (s) => void (s['/list/a/']!.body = '<a href="/list/b/">Read more</a>'), /link text "Readmore" says nothing/],
    ['a missing canonical', (s) => void (s['/list/a/']!.canonical = null), /\/list\/a\/: no canonical link/],
    ['a canonical for another URL', (s) => void (s['/list/a/']!.canonical = `${SITE}/list/a`), /canonical https:\/\/example.test\/list\/a is not/],
    ['JSON-LD that does not parse', (s) => void (s['/list/a/']!.jsonLd = '{"@context": '), /JSON-LD does not parse/],
    ['missing JSON-LD', (s) => void (s['/list/a/']!.jsonLd = null), /\/list\/a\/: no JSON-LD/],
    ['a page without a BreadcrumbList', (s) => void (s['/list/a/']!.jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', url: `${SITE}/list/a/` })), /no BreadcrumbList/],
    ['a home page without WebSite', (s) => void (s['/zh/']!.jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', url: `${SITE}/zh/` }, { '@type': 'Organization' }] })), /\/zh\/: home page JSON-LD has no WebSite/],
    ['two h1 elements', (s) => void (s['/list/a/']!.h1s = ['A', 'Another']), /\/list\/a\/: 2 h1 elements/],
    ['an image without alt', (s) => void (s['/list/a/']!.body = '<img src="/og.png">'), /image without alt/],
    ['a broken internal link', (s) => void s['/list/a/']!.links!.push('/nowhere/'), /\/list\/a\/: broken link \/nowhere\//],
    ['an orphan page', (s) => void (s['/list/']!.links = ['/list/a/']), /\/list\/b\/: no other public page links here/],
    ['a page four clicks from home', (s) => {
      s['/zh/list/b/']!.links = ['/zh/list/', '/zh/c/'];
      s['/zh/c/'] = { title: '丙页', description: words('丙'), links: ['/zh/d/'] };
      s['/zh/d/'] = { title: '丁页', description: words('丁'), links: ['/zh/'] };
      s['/c/'] = { title: 'Page C', description: english('C'), links: ['/list/'] };
      s['/d/'] = { title: 'Page D', description: english('D'), links: ['/c/'] };
    }, /\/zh\/d\/: more than 3 clicks from a home page/],
  ];

  it.each(broken)('fail on %s', (_, breakIt, expected) => {
    const site = goodSite();
    breakIt(site);
    const problems = build(site);
    expect(problems.some((p) => expected.test(p)), problems.join('\n')).toBe(true);
  });

  it('fail on a public page missing from the sitemap', () => {
    expect(build(goodSite(), ['/', '/list/', '/list/a/', '/zh/', '/zh/list/', '/zh/list/a/', '/zh/list/b/'])).toContain('/list/b/: missing from the sitemap');
  });

  it('fail on a dev page in the sitemap', () => {
    const all = Object.keys(goodSite()).filter((r) => !r.startsWith('/dev/'));
    expect(build(goodSite(), [...all, '/dev/tool/']).some((p) => /lists the dev page/.test(p))).toBe(true);
  });

  it('fail on a URL listed twice in the sitemap', () => {
    const all = Object.keys(goodSite()).filter((r) => !r.startsWith('/dev/'));
    expect(build(goodSite(), [...all, '/list/b/']).some((p) => /lists https:\/\/example.test\/list\/b\/ twice/.test(p))).toBe(true);
  });

  it('fail on a dev page that search engines may index', () => {
    const site = goodSite();
    site['/dev/tool/']!.noindex = false;
    expect(build(site)).toContain('/dev/tool/: dev page without noindex');
  });
});
