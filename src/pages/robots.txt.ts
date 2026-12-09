/** /robots.txt: allow everything and point crawlers at the sitemap. */
import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/schema';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
