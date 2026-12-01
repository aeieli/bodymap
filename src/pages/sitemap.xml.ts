import type { APIRoute } from 'astro';
import { loadContent } from '../i18n/content';
import { STAMPS } from '../lib/lastmod';
import { sitemapIndex } from '../lib/sitemap';
import { sitePages } from '../lib/site-pages';

export const GET: APIRoute = () =>
  new Response(sitemapIndex(sitePages(loadContent('zh')), STAMPS), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
