import type { APIRoute } from 'astro';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES } from '../i18n/locales';
import { STAMPS } from '../lib/lastmod';
import { sitemapIndex } from '../lib/sitemap';
import { sitePages } from '../lib/site-pages';

export const GET: APIRoute = () => {
  const pages = new Map(ENABLED_LOCALES.map((locale) => [locale, sitePages(loadContent(locale), locale)]));
  return new Response(sitemapIndex(pages, STAMPS), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
