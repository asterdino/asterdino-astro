/**
 * The inner pages linked from the navigation: About Us, Testimonials, the
 * Journal, Case Studies and Industries (overviews and one page per item).
 * Each opens with a PageHero; its text lives here.
 *
 * NOTE: these pages are placeholders. The heroes are short on purpose, and
 * the sections under them are the homepage's own, until each page gets its
 * real content.
 */
import { caseStudiesHref, industriesHref } from './home';

export const aboutHref = '/about/';
export const testimonialsHref = '/testimonials/';
export const journalHref = '/blog/';

/** Every page's breadcrumb trail starts here */
export const crumbsText = { home: 'Home', label: 'Breadcrumb', company: 'Company' };

export const companyPages = {
  heading: 'Company',
  links: [
    { label: 'About Us', href: aboutHref },
    { label: 'Testimonials', href: testimonialsHref },
    { label: 'Journal', href: journalHref },
  ],
};

export const aboutPage = {
  seo: {
    title: 'About Us',
    description: 'Who we are: a web design, AI automation and branding studio working from Dhaka and London.',
  },
  eyebrow: 'Company',
  title: 'About Us',
  lead: 'A small studio of designers, developers and marketers who stay with you long after launch.',
};

export const testimonialsPage = {
  seo: {
    title: 'Testimonials',
    description: 'What our clients say about working with Asterdino, in their own words and on video.',
  },
  eyebrow: 'Company',
  title: 'Testimonials',
  lead: 'What our clients say about working with us, in their own words.',
};

export const journalPage = {
  seo: {
    title: 'Journal',
    description: 'Notes on web design, AI automation, branding and growth from the Asterdino studio.',
  },
  eyebrow: 'Journal',
  title: 'Journal',
  lead: 'Notes on design, automation and growth from the studio. The first articles are on their way.',
};

export const caseStudiesPage = {
  href: caseStudiesHref,
  seo: {
    title: 'Case Studies',
    description:
      'Websites, apps and brands we’ve designed, built and shipped, and what they did for the business.',
  },
  eyebrow: 'Case Studies',
  title: 'Case Studies',
  lead: 'What we changed, what it did for the business, and what the client says now.',
  /** The glass panel on each case study */
  more: 'More case studies',
};

export const industriesPage = {
  href: industriesHref,
  seo: {
    title: 'Industries',
    description: 'The industries we design, build and automate for, from e-commerce to travel.',
  },
  eyebrow: 'Industries',
  title: 'Industries',
  lead: 'We tailor every site to your audience, goals and compliance needs.',
  /** The glass panel on each industry's page */
  all: 'All industries',
};
