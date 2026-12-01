import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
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
}

// A description long enough for the 70-character floor, made unique by its key.
const words = (key: string) => `${key}：这是一段用来测试的页面描述，写清楚这一页讲什么、适合谁看、能在页面上找到哪些内容，长度落在搜索结果能够完整显示出来的范围之内，不长也不短。`;

function jsonLd(route: string): string {
  const url = `${SITE}${route}`;
  const page = { '@type': 'WebPage', url };
  const graph =
    route === '/'
      ? [page, { '@type': 'WebSite' }, { '@type': 'Organization' }]
      : [page, { '@type': 'BreadcrumbList', itemListElement: [{ item: `${SITE}/` }, { item: url }] }];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function html(route: string, page: Page): string {
  const canonical = page.canonical === undefined ? `${SITE}${route}` : page.canonical;
  const ld = page.jsonLd === undefined ? jsonLd(route) : page.jsonLd;
  return `<!doctype html><html><head>
<title>${page.title}${route === '/' ? '' : ' · 身体信号图鉴'}</title>
<meta name="description" content="${page.description}" />
${canonical ? `<link rel="canonical" href="${canonical}" />` : ''}
<meta name="applicable-device" content="pc,mobile" />
${page.noindex ? '<meta name="robots" content="noindex, nofollow" />' : ''}
<meta property="og:title" content="t" /><meta property="og:description" content="d" />
<meta property="og:url" content="${SITE}${route}" /><meta property="og:image" content="${SITE}/og.png" />
<meta name="twitter:card" content="summary_large_image" />
${ld === null ? '' : `<script type="application/ld+json">${ld}</script>`}
</head><body>
${(page.h1s ?? [page.title]).map((h) => `<h1>${h}</h1>`).join('')}
${(page.links ?? []).map((href) => `<a href="${href}">去 ${href}</a>`).join('')}
${page.body ?? ''}
</body></html>`;
}

/** A site that passes every rule: home links to a list, the list links to two leaves. */
function goodSite(): Record<string, Page> {
  return {
    '/': { title: '首页', description: words('首页'), links: ['/list/'] },
    '/list/': { title: '列表', description: words('列表'), links: ['/list/a/', '/list/b/'] },
    '/list/a/': { title: '甲页', description: words('甲'), links: ['/list/', '/og.png'], body: '<img src="/og.png" alt="甲的图" />' },
    '/list/b/': { title: '乙页', description: words('乙'), links: ['/list/'] },
    '/dev/tool/': { title: '工具', description: words('工具'), noindex: true },
  };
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
    ['duplicate titles', (s) => void (s['/list/b/']!.title = '甲页'), /\/list\/b\/: same title as \/list\/a\//],
    ['duplicate descriptions', (s) => void (s['/list/b/']!.description = words('甲')), /\/list\/b\/: same description as \/list\/a\//],
    ['a title over 30 characters', (s) => void (s['/list/a/']!.title = '一'.repeat(31)), /title .* is 31 characters/],
    ['a description under 70 characters', (s) => void (s['/list/a/']!.description = '太短了'), /description is 3 characters/],
    ['a description over 120 characters', (s) => void (s['/list/a/']!.description = '长'.repeat(121)), /description is 121 characters/],
    ['a missing canonical', (s) => void (s['/list/a/']!.canonical = null), /\/list\/a\/: no canonical link/],
    ['a canonical for another URL', (s) => void (s['/list/a/']!.canonical = `${SITE}/list/a`), /canonical https:\/\/example.test\/list\/a is not/],
    ['JSON-LD that does not parse', (s) => void (s['/list/a/']!.jsonLd = '{"@context": '), /JSON-LD does not parse/],
    ['missing JSON-LD', (s) => void (s['/list/a/']!.jsonLd = null), /\/list\/a\/: no JSON-LD/],
    ['a page without a BreadcrumbList', (s) => void (s['/list/a/']!.jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', url: `${SITE}/list/a/` })), /no BreadcrumbList/],
    ['a home page without WebSite', (s) => void (s['/']!.jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', url: `${SITE}/` }, { '@type': 'Organization' }] })), /home page JSON-LD has no WebSite/],
    ['two h1 elements', (s) => void (s['/list/a/']!.h1s = ['甲', '又一个']), /\/list\/a\/: 2 h1 elements/],
    ['an image without alt', (s) => void (s['/list/a/']!.body = '<img src="/og.png">'), /image without alt/],
    ['a broken internal link', (s) => void s['/list/a/']!.links!.push('/nowhere/'), /\/list\/a\/: broken link \/nowhere\//],
    ['an orphan page', (s) => void (s['/list/']!.links = ['/list/a/']), /\/list\/b\/: no other public page links here/],
    ['a page four clicks from home', (s) => {
      s['/list/b/']!.links = ['/list/', '/c/'];
      s['/c/'] = { title: '丙页', description: words('丙'), links: ['/d/'] };
      s['/d/'] = { title: '丁页', description: words('丁'), links: ['/'] };
    }, /\/d\/: more than 3 clicks from the home page/],
  ];

  it.each(broken)('fail on %s', (_, breakIt, expected) => {
    const site = goodSite();
    breakIt(site);
    const problems = build(site);
    expect(problems.some((p) => expected.test(p)), problems.join('\n')).toBe(true);
  });

  it('fail on a public page missing from the sitemap', () => {
    expect(build(goodSite(), ['/', '/list/', '/list/a/'])).toContain('/list/b/: missing from the sitemap');
  });

  it('fail on a dev page in the sitemap', () => {
    expect(build(goodSite(), ['/', '/list/', '/list/a/', '/list/b/', '/dev/tool/']).some((p) => /lists the dev page/.test(p))).toBe(true);
  });

  it('fail on a URL listed twice in the sitemap', () => {
    expect(build(goodSite(), ['/', '/list/', '/list/a/', '/list/b/', '/list/b/']).some((p) => /lists https:\/\/example.test\/list\/b\/ twice/.test(p))).toBe(true);
  });

  it('fail on a dev page that search engines may index', () => {
    const site = goodSite();
    site['/dev/tool/']!.noindex = false;
    expect(build(site)).toContain('/dev/tool/: dev page without noindex');
  });
});
