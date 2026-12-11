/**
 * /sitemap.xml: every public page, for search engines (listed in robots.txt).
 * New pages need adding here; the design guide is left out on purpose.
 */
import type { APIRoute } from 'astro';
import { allServices, serviceCategories, servicesHref } from '../data/services';
import { legalPages } from '../data/legal';
import { caseStudiesHref, industries, industriesHref } from '../data/home';
import { caseStudies } from '../data/case-studies';
import { aboutHref, journalHref, testimonialsHref } from '../data/pages';
import { absoluteUrl } from '../lib/schema';
import { getPosts } from '../lib/blog';
import { site } from '../data/site';

const posts = await getPosts();

const paths = [
  '/',
  site.contactHref,
  servicesHref,
  ...serviceCategories.map((category) => category.href),
  ...allServices.map((service) => service.href),
  ...legalPages.map((page) => `/${page.slug}/`),
  aboutHref,
  testimonialsHref,
  journalHref,
  ...posts.map((post) => post.href),
  caseStudiesHref,
  ...caseStudies.map((project) => project.href),
  industriesHref,
  ...industries.items.map((industry) => industry.href),
];

export const GET: APIRoute = () => {
  const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
