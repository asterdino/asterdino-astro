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
import type { IconName } from '../../lib/icons';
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
   Service cards (components/ui/ServiceCard.astro)
   --------------------------------------------------------------------------- */
/** What a service card shows */
export interface ServiceCardContent {
  title: string;
  description: string;
  icon: IconName;
  href: string;
  /** Card photo name in src/assets/services */
  image: string;
  /** A short list under the description */
  points: string[];
  /** The button's label */
  action: string;
}

/** How many points a card lists */
const CARD_POINTS = 3;

/** A service as a card: its first few deliverables are the points */
export function serviceCard(service: Service): ServiceCardContent {
  return {
    title: service.title,
    description: service.summary,
    icon: service.icon,
    href: service.href,
    image: service.slug,
    points: service.includes.slice(0, CARD_POINTS).map((point) => point.title),
    action: service.action,
  };
}

/** A category as a card: its first few services are the points */
export function categoryCard(category: ServiceCategory): ServiceCardContent {
  return {
    title: category.label,
    description: category.summary,
    icon: category.icon,
    href: category.href,
    image: category.slug,
    points: category.services.slice(0, CARD_POINTS).map((service) => service.title),
    action: category.action,
  };
}

/* ---------------------------------------------------------------------------
   The overview page, /services/
   PLACEHOLDER: the starting points and the FAQ answers are drafts; confirm
   the promises in them (start dates, pricing) before launch.
   --------------------------------------------------------------------------- */
/** A situation a visitor may be in, and the services we would start with */
export interface StartingPoint {
  title: string;
  text: string;
  icon: IconName;
  services: Service[];
}

/** "6 services" */
const serviceCount = (count: number) => `${count} services`;

export const servicesHub = {
  seo: {
    title: 'Web Design, AI, Branding & Marketing Services',
    description:
      'Websites and apps, AI automation, branding, growth marketing and ongoing care, delivered by one senior team from first strategy call to launch and beyond.',
  } satisfies Seo,
  headline: 'Websites, AI, brand and growth, under one roof',
  lead: 'One senior team for everything your business needs online: we design and build websites and apps, automate busywork with AI, shape your brand and bring in customers.',
  hero: {
    primary: { label: 'Book a 30-Minute Strategy Call', href: '/contact/' },
    secondary: { label: 'See the work', href: '#work' },
    /** Names the hero's jump list of practices for screen readers */
    practices: 'Our practices',
    count: serviceCount,
  },
  /** Every practice as a chapter, its services as an accordion (ServiceCatalog) */
  practices: {
    /** Names the section for screen readers */
    label: 'Our practices',
    /** Over each service's deliverables */
    includes: 'What we deliver',
  },
  /** Situations, each with the services we'd start with (ServiceStarts) */
  starts: {
    eyebrow: 'Where to begin',
    title: 'Start wherever you are',
    description:
      'Most clients arrive with a goal, not a service in mind. Find the line that sounds like you and see where we’d begin.',
    label: 'We’d start with',
    items: [
      {
        title: 'Starting from scratch',
        text: 'A new business or a fresh idea, and nothing online that does it justice yet.',
        icon: 'rocket',
        services: ['brand-strategy-positioning', 'logo-visual-identity', 'business-corporate-websites'].map(
          getService,
        ),
      },
      {
        title: 'A website that underperforms',
        text: 'People visit, then leave. It looks dated, loads slowly or rarely turns into an enquiry.',
        icon: 'gauge',
        services: [
          'website-redesign-migration',
          'conversion-rate-optimization',
          'search-engine-optimization',
        ].map(getService),
      },
      {
        title: 'A team buried in busywork',
        text: 'Hours every week go on copying data, chasing leads and answering the same questions.',
        icon: 'workflow',
        services: ['ai-strategy-consulting', 'workflow-crm-automation', 'ai-agents-chatbots'].map(getService),
      },
      {
        title: 'Ready for more customers',
        text: 'The offer works and customers love it. Now you need a steady flow of the right ones.',
        icon: 'target',
        services: ['search-engine-optimization', 'paid-advertising', 'lead-generation-funnels'].map(
          getService,
        ),
      },
      {
        title: 'Live and in need of a steady hand',
        text: 'Your site, app or automations are up. You want them safe, fast and improving without a new hire.',
        icon: 'shield',
        services: ['web-care-security', 'feature-sprints-upgrades', 'dedicated-dev-retainers'].map(
          getService,
        ),
      },
    ] satisfies StartingPoint[],
    /** The blue tile after the situations */
    help: {
      title: 'Not sure where you fit?',
      text: 'Tell us where you are on a free 30-minute call. You’ll leave with a clear first step, whoever takes it.',
      action: { label: 'Book a free call', href: '/contact/' },
    },
  },
  /** How a project starts, as a staircase of four steps (ServiceProcess).
      PLACEHOLDER: confirm the timings with the owner */
  process: {
    eyebrow: 'How we work',
    title: 'Your first weeks, written down',
    description:
      'No guesswork. Every step has an owner and a date, and you see the whole plan before any work starts.',
    action: { label: 'Book a free call', href: '/contact/' },
    steps: [
      {
        when: 'Day 1',
        title: 'Strategy call',
        text: 'We learn the business and the goal, and agree the numbers that will tell us it worked.',
      },
      {
        when: 'Week 1',
        title: 'Scope and fixed quote',
        text: 'A written plan with the deliverables, the timeline and one price. Nothing starts until you approve it.',
      },
      {
        when: 'Weeks 2–6',
        title: 'Design and build',
        text: 'Weekly demos you can click through, made by the same senior team from first sketch to launch.',
      },
      {
        when: 'Launch',
        title: 'Launch and handover',
        text: 'We go live, train your team and stay on to measure, fix and improve.',
      },
    ],
  },
  /** The case studies as a cover-flow gallery (WorkGallery) */
  work: {
    eyebrow: 'Selected work',
    title: 'Results from every practice',
    description:
      'Websites, brands, automations and campaigns we’ve shipped, and what changed for the business afterwards.',
    labels: {
      gallery: 'Case studies',
      tabs: 'Choose a case study',
      previous: 'Previous case study',
      next: 'Next case study',
      pause: 'Pause the case study slideshow',
      play: 'Play the case study slideshow',
      read: 'Read case study',
    },
    all: { label: 'Browse all case studies', href: '/case-studies/' },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Before you pick a service',
    description: 'Straight answers to what people ask us before they choose where to start.',
    items: [
      {
        question: 'Can we hire you for just one service?',
        answer:
          'Yes. Plenty of clients start with one piece, like a new website, a brand refresh or a single automation, and add more later. Because one team does all of it, each new piece fits the last.',
      },
      {
        question: 'Do you work on existing websites and tools?',
        answer:
          'Often. We redesign, speed up and extend sites and apps already in use, and connect AI and automation to the tools your team relies on today. We review what you have first, so nothing that works gets thrown away.',
      },
      {
        question: 'Who actually does the work?',
        answer:
          'A small senior team. The people on your first call are the people who design, build and launch your project, and you talk to them directly the whole way through.',
      },
      {
        question: 'Can you add AI to the tools we already use?',
        answer:
          'Usually, yes. Most of our AI work plugs into existing CRMs, inboxes, help desks and spreadsheets rather than replacing them. We start with the one process that eats the most time and prove it pays off before going further.',
      },
      {
        question: 'How much does a project cost?',
        answer:
          'Every project is priced to its scope. After a free 30-minute call we send a fixed quote and timeline, so you know the full cost before anything starts. Ongoing work, such as care plans and retainers, has a set monthly fee.',
      },
      {
        question: 'How soon can you start?',
        answer:
          'Most projects kick off within one to two weeks of the scope being agreed. If you have a hard deadline, tell us on the first call and we’ll say honestly whether we can meet it.',
      },
    ] satisfies Faq[],
  },
};

/* ---------------------------------------------------------------------------
   Wording shared by the category and service pages
   --------------------------------------------------------------------------- */
export const servicePageText = {
  breadcrumb: { home: 'Home', services: 'Services' },
  hero: {
    primary: { label: 'Book a 30-Minute Strategy Call', href: '/contact/' },
    secondary: { label: 'View projects', href: '/#results' },
    /** Over the list of links beside the title */
    inCategory: 'In this category',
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
    cta: { label: 'Book a 30-Minute Strategy Call', href: '/contact/' },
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
