/**
 * Services: the single source for every place a service appears — the
 * homepage tabs, the header menu, the footer, the contact form, the
 * "See what AI can do" answers and the service pages themselves.
 *
 *   /services/                         the overview (`servicesHub`)
 *   /services/<category>/              one page per category
 *   /services/<category>/<service>/    one page per service
 *
 * Each category's copy lives in its own file beside this one. URLs end in a
 * slash, as the built pages' canonical links do.
 */
import type { CategoryContent, Faq, Point, Seo, ServiceContent } from './types';
import { websites } from './websites';
import { automation } from './automation';
import { brand } from './brand';
import { growth } from './growth';
import { care } from './care';

export type { Faq, Point, Seo };

export interface Service extends ServiceContent {
  href: string;
  /** The category it belongs to */
  category: { slug: string; label: string; href: string };
}

export interface ServiceCategory extends Omit<CategoryContent, 'services'> {
  href: string;
  services: Service[];
}

export const servicesHref = '/services/';

/** Categories in menu order */
export const serviceCategories: ServiceCategory[] = [websites, automation, brand, growth, care].map(
  ({ services, ...category }) => {
    const href = `${servicesHref}${category.slug}/`;
    return {
      ...category,
      href,
      services: services.map((service) => ({
        ...service,
        href: `${href}${service.slug}/`,
        category: { slug: category.slug, label: category.label, href },
      })),
    };
  },
);

export const allServices: Service[] = serviceCategories.flatMap((category) => category.services);

/** A category by its slug; a wrong slug fails the build rather than the page */
export function getCategory(slug: string): ServiceCategory {
  const category = serviceCategories.find((item) => item.slug === slug);
  if (!category) throw new Error(`Unknown service category "${slug}"`);
  return category;
}

/** A service by its slug; a wrong slug fails the build rather than the page */
export function getService(slug: string): Service {
  const service = allServices.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service "${slug}"`);
  return service;
}

/* ---------------------------------------------------------------------------
   The overview page, /services/
   --------------------------------------------------------------------------- */
export const servicesHub = {
  seo: {
    title: 'Web Design, AI, Branding & Marketing Services',
    description:
      'Websites and apps, AI automation, branding, growth marketing and ongoing care, delivered by one senior team from first strategy call to launch and beyond.',
  } satisfies Seo,
  eyebrow: 'Our services',
  headline: 'Websites, AI, brand and growth, under one roof',
  lead: 'One senior team for everything your business needs online: we design and build websites and apps, automate busywork with AI, shape your brand and bring in customers.',
  index: {
    eyebrow: 'What we do',
    title: 'Five ways we help you grow',
    description:
      'Explore a practice, or go straight to a service to see what’s included, how we work and what clients ask.',
    explore: 'Explore',
    /** "6 services" */
    count: (count: number) => `${count} services`,
  },
};

/* ---------------------------------------------------------------------------
   Wording shared by the category and service pages
   --------------------------------------------------------------------------- */
export const servicePageText = {
  breadcrumb: { label: 'Breadcrumb', home: 'Home', services: 'Services' },
  hero: {
    primary: { label: 'Book a 30-Minute Strategy Call', href: '#contact' },
    secondary: { label: 'View projects', href: '/#results' },
    /** Over the list of links beside the title */
    inCategory: 'In this category',
    categories: 'Our services',
  },
  includes: {
    eyebrow: 'What’s included',
    title: 'Everything you need, nothing you don’t',
    description: 'Every project is scoped to your goals. These are the pieces it usually includes.',
  },
  outcomes: {
    eyebrow: 'Why it pays off',
    title: 'What changes for your business',
    tools: 'Tools and platforms we use',
  },
  process: {
    eyebrow: 'How we work',
    description: 'Clear steps, a fixed scope and regular check-ins, so you always know what happens next.',
    cta: { label: 'Book a 30-Minute Strategy Call', href: '#contact' },
  },
  offer: { eyebrow: 'Services' },
  related: {
    title: 'More ways we can help',
    /** The link to the category page under the cards */
    all: (label: string) => `All ${label} services`,
  },
  others: {
    eyebrow: 'More services',
    title: 'Explore our other services',
    description: 'Most clients combine two or three. One team means everything fits together.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common questions',
    description: (topic: string) => `Straight answers about ${topic}, before we start working together.`,
  },
};
