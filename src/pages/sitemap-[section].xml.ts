import type { APIRoute, GetStaticPaths } from 'astro';
import { loadContent } from '../domain/schema';
import { STAMPS } from '../lib/lastmod';
import { urlset } from '../lib/sitemap';
import { SITEMAP_SECTIONS, sitePages, type SitemapSection } from '../lib/site-pages';

export const getStaticPaths: GetStaticPaths = () => SITEMAP_SECTIONS.map((section) => ({ params: { section } }));

export const GET: APIRoute = ({ params }) => {
  const pages = sitePages(loadContent()).filter((page) => page.section === (params.section as SitemapSection));
  return new Response(urlset(pages, STAMPS), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
