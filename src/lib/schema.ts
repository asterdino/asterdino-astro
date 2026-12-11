/**
 * Builders for schema.org structured data, rendered by
 * src/components/seo/JsonLd.astro. Every URL is made absolute from the site
 * address, and the organisation is described once and referenced by @id.
 */
import { site } from '../data/site';
import type { Faq, Service, ServiceCategory } from '../data/services';
import type { Post } from './blog';
import type { Project } from '../data/home';

export type SchemaNode = Record<string, unknown>;

/** "/services/" → "https://asterdino.com/services/" */
export const absoluteUrl = (path: string): string => new URL(path, site.url).href;

const organizationId = absoluteUrl('/#organization');

export const organization = (): SchemaNode => ({
  '@type': 'Organization',
  '@id': organizationId,
  name: site.name,
  url: absoluteUrl('/'),
  logo: absoluteUrl('/favicon-512.png'),
  description: site.description,
  email: site.contact.email,
});

export const website = (): SchemaNode => ({
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  name: site.name,
  url: absoluteUrl('/'),
  publisher: { '@id': organizationId },
});

/** The trail shown above a page's title, home first */
export const breadcrumbs = (trail: { label: string; href: string }[]): SchemaNode => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.label,
    item: absoluteUrl(crumb.href),
  })),
});

export const faqPage = (faqs: Faq[]): SchemaNode => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

const offerCatalog = (name: string, services: Service[]): SchemaNode => ({
  '@type': 'OfferCatalog',
  name,
  itemListElement: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: service.title, url: absoluteUrl(service.href) },
  })),
});

/** A service page: the service, offered by the organisation */
export const serviceNode = (service: Service): SchemaNode => ({
  '@type': 'Service',
  '@id': `${absoluteUrl(service.href)}#service`,
  name: service.title,
  serviceType: service.title,
  category: service.category.label,
  description: service.seo.description,
  url: absoluteUrl(service.href),
  areaServed: 'Worldwide',
  provider: { '@id': organizationId },
});

/** A category page: the category as a service with its services as offers */
export const categoryNode = (category: ServiceCategory): SchemaNode => ({
  '@type': 'Service',
  '@id': `${absoluteUrl(category.href)}#service`,
  name: category.label,
  serviceType: category.label,
  description: category.seo.description,
  url: absoluteUrl(category.href),
  areaServed: 'Worldwide',
  provider: { '@id': organizationId },
  hasOfferCatalog: offerCatalog(category.label, category.services),
});

/** The services overview: the organisation's whole catalogue, by category */
export const catalogNode = (categories: ServiceCategory[]): SchemaNode => ({
  ...organization(),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `${site.name} services`,
    itemListElement: categories.map((category) => offerCatalog(category.label, category.services)),
  },
});

/** A Journal article's author: the studio itself is the organisation */
const authorNode = (author: Post['author']): SchemaNode =>
  author.mark ? { '@id': organizationId } : { '@type': 'Person', name: author.name, jobTitle: author.role };

/** One Journal article */
export const blogPosting = (post: Post): SchemaNode => ({
  '@type': 'BlogPosting',
  '@id': `${absoluteUrl(post.href)}#article`,
  headline: post.title,
  description: post.description,
  url: absoluteUrl(post.href),
  mainEntityOfPage: absoluteUrl(post.href),
  datePublished: post.date.toISOString(),
  dateModified: (post.updated ?? post.date).toISOString(),
  articleSection: post.categoryLabel,
  keywords: post.tags.join(', '),
  author: authorNode(post.author),
  publisher: { '@id': organizationId },
});

/** The Journal's archive: the blog and its articles */
export const blogNode = (href: string, name: string, description: string, posts: Post[]): SchemaNode => ({
  '@type': 'Blog',
  '@id': `${absoluteUrl(href)}#blog`,
  name,
  description,
  url: absoluteUrl(href),
  publisher: { '@id': organizationId },
  blogPost: posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: absoluteUrl(post.href),
    datePublished: post.date.toISOString(),
  })),
});

/** The case studies page: a collection, its projects as a numbered list */
export const caseStudiesNode = (
  href: string,
  name: string,
  description: string,
  projects: Project[],
): SchemaNode => ({
  '@type': 'CollectionPage',
  '@id': `${absoluteUrl(href)}#collection`,
  name,
  description,
  url: absoluteUrl(href),
  publisher: { '@id': organizationId },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: absoluteUrl(project.href),
    })),
  },
});
