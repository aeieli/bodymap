// The on-page and site-wide SEO rules check:pages applies to a built site. Each problem is "<route>: <message>".
// site-rules.test.ts builds a small site that passes, then breaks it one rule at a time.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { alternates, ENABLED_LOCALES, LOCALES, localePath, splitLocale } from '../../src/i18n/locales.ts';

// Title, description and link-text limits come from each language's entry in the locale registry.
const MAX_CLICKS = 3;
const HOMES = ENABLED_LOCALES.map((locale) => localePath(locale, '/'));

const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const chars = (s) => [...s].length;
const meta = (html, attr, key) => new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`).exec(html)?.[1];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function htmlFiles(dist) {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (name.endsWith('.html') && !name.startsWith('__')) files.push(path);
    }
  };
  walk(dist);
  return files;
}

/** The internal page a link points at, as a route with a trailing slash, or null for external and asset links. */
function linkedRoute(href) {
  if (!href.startsWith('/') || href.startsWith('//')) return null;
  return decodeURI(href.replace(/[?#].*$/, ''));
}

function resolves(dist, route) {
  if (route.endsWith('/')) return existsSync(join(dist, route, 'index.html'));
  return existsSync(join(dist, route));
}

function sitemapLocs(dist, site, fail) {
  const index = join(dist, 'sitemap.xml');
  if (!existsSync(index)) {
    fail('/sitemap.xml', 'missing');
    return [];
  }
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  return locs(readFileSync(index, 'utf8')).flatMap((child) => {
    const file = join(dist, child.replace(site, ''));
    if (!existsSync(file)) {
      fail('/sitemap.xml', `lists ${child}, which was not built`);
      return [];
    }
    return locs(readFileSync(file, 'utf8'));
  });
}

/** hreflang -> href of the page's <link rel="alternate"> tags, in document order. */
function hreflangLinks(html) {
  return [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, hreflang, href]) => ({ hreflang, href: decode(href) }));
}

function checkJsonLd(html, route, canonical, fail) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length === 0) return fail('no JSON-LD');
  const nodes = [];
  for (const [, body] of blocks) {
    let data;
    try {
      data = JSON.parse(body);
    } catch (error) {
      return fail(`JSON-LD does not parse: ${error.message}`);
    }
    if (data['@context'] !== 'https://schema.org') fail('JSON-LD @context is not https://schema.org');
    nodes.push(...(data['@graph'] ?? [data]));
  }
  if (nodes.some((node) => typeof node?.['@type'] !== 'string')) fail('a JSON-LD node has no @type');
  const types = new Set(nodes.map((node) => node['@type']));
  const page = nodes.find((node) => /Page$/.test(node['@type']));
  if (!page) fail('JSON-LD has no page node');
  else if (page.url !== canonical) fail(`JSON-LD page url ${page.url} is not the canonical URL`);
  if (HOMES.includes(route)) {
    for (const type of ['WebSite', 'Organization']) if (!types.has(type)) fail(`home page JSON-LD has no ${type}`);
    return;
  }
  const crumbs = nodes.find((node) => node['@type'] === 'BreadcrumbList')?.itemListElement;
  if (!Array.isArray(crumbs) || crumbs.length < 2) fail('JSON-LD has no BreadcrumbList');
  else if (crumbs.at(-1).item !== canonical) fail('BreadcrumbList does not end at this page');
}

/**
 * Every problem in the built site at `dist`. Public pages are all HTML pages except /dev/ and the 404 page.
 */
export function checkSite(dist, { site }) {
  const problems = [];
  const fail = (route, message) => problems.push(`${route}: ${message}`);
  const pages = new Map();
  const seen = { title: new Map(), description: new Map() };

  for (const file of htmlFiles(dist)) {
    const route = `/${relative(dist, file).replace(/index\.html$/, '')}`;
    pages.set(route, readFileSync(file, 'utf8'));
  }
  const isPublic = (route) => !route.startsWith('/dev/') && route !== '/404.html';
  const publicRoutes = [...pages.keys()].filter(isPublic);
  const links = new Map();
  const versions = new Map();

  for (const [route, html] of pages) {
    const pageFail = (message) => fail(route, message);
    const noindex = /<meta name="robots" content="noindex/.test(html);
    if (route.startsWith('/dev/')) {
      if (!noindex) pageFail('dev page without noindex');
      continue;
    }

    const { locale, path } = splitLocale(route === '/404.html' ? '/' : route);
    const rules = LOCALES[locale];
    const lang = /<html\b[^>]*\blang="([^"]*)"/.exec(html)?.[1];
    if (lang !== rules.tag) pageFail(`html lang is ${lang ?? 'missing'}, not ${rules.tag}`);

    const anchors = [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/g)].map((m) => ({ href: decode(m[1]), switcher: /\bhreflang="/.test(m[0]) }));
    if (anchors.some(({ href }) => href.startsWith('/dev/'))) pageFail('links to a /dev/ page');
    const targets = new Set();
    for (const { href, switcher } of anchors) {
      const target = linkedRoute(href);
      if (target === null) continue;
      if (!resolves(dist, target)) pageFail(`broken link ${href}`);
      // The switcher's links lead to the same page in another language; reachability is counted within a language.
      else if (target !== route && !switcher) targets.add(target);
      // Pages link within their own language; only the language switcher (hreflang links) crosses over.
      if (isPublic(route) && !switcher && /\/$/.test(target) && splitLocale(target).locale !== locale) pageFail(`links to ${href}, a page in another language`);
    }
    if (isPublic(route)) links.set(route, targets);

    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      if (!/\balt="/.test(tag)) pageFail(`image without alt: ${tag.slice(0, 80)}`);
    }

    const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
    if (h1s.length !== 1) pageFail(`${h1s.length} h1 elements`);
    else if (!text(h1s[0][0])) pageFail('empty h1');

    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    const firstH1 = levels.indexOf(1);
    if (levels.slice(0, firstH1).some((l) => l > 1)) pageFail('a heading comes before the h1');
    levels.forEach((level, i) => {
      if (i > 0 && level > levels[i - 1] + 1) pageFail(`heading jumps from h${levels[i - 1]} to h${level}`);
    });

    const suffix = ` · ${rules.siteName}`;
    const title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
    const head = title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
    if (!title.endsWith(suffix) && !HOMES.includes(route)) pageFail(`title "${title}" lacks the site name`);
    if (chars(head) > rules.titleMax) pageFail(`title "${head}" is ${chars(head)} characters, over ${rules.titleMax}`);

    const description = decode(meta(html, 'name', 'description') ?? '');
    const { min, max } = rules.description;
    if (chars(description) < min || chars(description) > max) pageFail(`description is ${chars(description)} characters, outside ${min}-${max}`);
    if (isPublic(route)) {
      for (const [key, value] of [['title', title], ['description', description]]) {
        const other = seen[key].get(value);
        if (other) pageFail(`same ${key} as ${other}`);
        else seen[key].set(value, route);
      }
      const found = hreflangLinks(html);
      const expected = alternates(path).map((a) => ({ hreflang: a.hreflang, href: `${site}${a.path}` }));
      if (JSON.stringify(found) !== JSON.stringify(expected)) {
        pageFail(`hreflang links are ${found.map((a) => `${a.hreflang} ${a.href}`).join(', ') || 'missing'}; expected every language and x-default`);
      }
      versions.set(route, found);
    }

    const expected = `${site}${route === '/404.html' ? '/404/' : route}`;
    const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
    if (!canonical) pageFail('no canonical link');
    else if (canonical !== expected) pageFail(`canonical ${canonical} is not ${expected}`);
    if (meta(html, 'name', 'applicable-device') !== 'pc,mobile') pageFail('no applicable-device');
    for (const key of ['og:title', 'og:description', 'og:url', 'og:image']) {
      if (!meta(html, 'property', key)) pageFail(`no ${key}`);
    }
    const image = meta(html, 'property', 'og:image') ?? '';
    if (!image.startsWith(site)) pageFail('og:image is not absolute');
    else if (!existsSync(join(dist, image.slice(site.length)))) pageFail(`og:image ${image} was not built`);
    if (!meta(html, 'name', 'twitter:card')) pageFail('no twitter:card');
    if (isPublic(route)) checkJsonLd(html, route, canonical ?? expected, pageFail);

    const generic = new Set(rules.genericLinks.map((l) => l.replace(/\s/g, '').toLowerCase()));
    for (const [, inner] of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
      const label = text(inner).replace(/[→\s]/g, '');
      if (generic.has(label.toLowerCase())) pageFail(`link text "${label}" says nothing about where it goes`);
    }
  }

  const locs = sitemapLocs(dist, site, fail);
  const listed = new Set();
  for (const loc of locs) {
    const route = loc.startsWith(site) ? loc.slice(site.length) : loc;
    if (listed.has(route)) fail('/sitemap.xml', `lists ${loc} twice`);
    listed.add(route);
    if (route.startsWith('/dev/')) fail('/sitemap.xml', `lists the dev page ${loc}`);
    else if (!pages.has(route)) fail('/sitemap.xml', `lists ${loc}, which was not built`);
  }
  for (const route of publicRoutes) if (!listed.has(route)) fail(route, 'missing from the sitemap');

  // Each language version must name the others, and each of those must name it back.
  for (const [route, found] of versions) {
    for (const { hreflang, href } of found) {
      if (!href.startsWith(site)) continue;
      const target = href.slice(site.length);
      if (!pages.has(target)) fail(route, `hreflang ${hreflang} points to ${href}, which was not built`);
      else if (versions.has(target) && !versions.get(target).some((a) => a.href === `${site}${route}`)) fail(route, `${target} does not link back to this page`);
    }
  }

  const linkedTo = new Set([...links.values()].flatMap((targets) => [...targets]));
  for (const route of publicRoutes) if (!HOMES.includes(route) && !linkedTo.has(route)) fail(route, 'no other public page links here');

  const homes = HOMES.filter((home) => pages.has(home));
  const depth = new Map(homes.map((home) => [home, 0]));
  for (let queue = [...homes]; queue.length; ) {
    const route = queue.shift();
    for (const target of links.get(route) ?? []) {
      if (depth.has(target) || !isPublic(target)) continue;
      depth.set(target, depth.get(route) + 1);
      queue.push(target);
    }
  }
  for (const route of publicRoutes) {
    if (linkedTo.has(route) && (depth.get(route) ?? Infinity) > MAX_CLICKS) fail(route, `more than ${MAX_CLICKS} clicks from a home page`);
  }

  return { problems: [...new Set(problems)], pages: pages.size };
}
