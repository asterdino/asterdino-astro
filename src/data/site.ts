/**
 * Site-wide configuration: brand, contact details, navigation and footer.
 * Anything that appears on more than one page lives here.
 *
 * NOTE: phone, email and social URLs are placeholders — replace them with the
 * real Asterdino details before launch.
 */
import type { IconName } from '../lib/icons';
import { getCategory, serviceCategories, servicesHref } from './services';
import { caseStudiesHref, faq, industriesHref } from './home';
import { aboutHref, journalHref, testimonialsHref } from './pages';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  /** Opens the full-width panel (see `servicesMenu`) instead of a page */
  panel?: 'services';
}

export interface SocialLink extends NavLink {
  /** simple-icons slug, or `linkedin` (custom glyph) */
  icon: 'x' | 'linkedin' | 'facebook' | 'instagram' | 'youtube' | 'dribbble';
}

export const site = {
  name: 'Asterdino',
  tagline: 'Web design, AI automation & branding studio',
  description:
    'Asterdino builds websites and apps, automates busywork with AI, shapes brands and runs growth marketing for ambitious businesses, with care long after launch.',
  url: 'https://asterdino.com',
  locale: 'en',
  themeColor: '#2F7EF7',
  contact: {
    phone: '+1 (234) 567-890',
    phoneHref: 'tel:+1234567890',
    email: 'hello@asterdino.com',
    emailHref: 'mailto:hello@asterdino.com',
    /** WhatsApp chat link: wa.me/<number in international format, digits only> */
    whatsappHref: 'https://wa.me/1234567890',
    /** cal.com booking (BookingCalendar): the account, the event, its length
     *  in minutes, and the event's public page (the fallback link) */
    calUser: 'asterdino',
    calEvent: '15min',
    calMinutes: 30,
    calHref: 'https://cal.com/asterdino/15min',
    /** The project form posts here: public/api/contact.php on Hostinger.
     *  In development (astro dev has no PHP) the form fakes a send instead. */
    formEndpoint: '/api/contact.php',
  },
  primaryCta: { label: 'Talk to us', href: '/contact/' },
  /** The contact page */
  contactHref: '/contact/',
} as const;

/** The header. "Talk to us" (site.primaryCta) takes the place of a Contact link. */
export const navigation: NavItem[] = [
  { label: 'Services', href: servicesHref, panel: 'services' },
  { label: 'Case Studies', href: caseStudiesHref },
  { label: 'About Us', href: aboutHref },
  { label: 'Testimonials', href: testimonialsHref },
  { label: 'Journal', href: journalHref },
];

const care = getCategory('care-and-support');

/**
 * The Services panel: one column per category, Care & Support last on the
 * living gradient, since it applies to everything we build. Under them, a
 * line from the founder in place of a sales pitch. On phones the same
 * groups slide in over the menu.
 */
export const servicesMenu = {
  label: 'Our services',
  groups: [...serviceCategories.filter((category) => category !== care), care].map((category) => ({
    label: category.label,
    href: category.href,
    icon: category.icon,
    /** Care & Support's line over its services until one is pointed at */
    summary: category.summary,
    /** Care & Support's column is the living one */
    living: category === care,
    note: category === care ? 'For everything we build' : undefined,
    services: category.services.map((service) => ({
      label: service.title,
      href: service.href,
      summary: service.summary,
    })),
  })),
  all: { label: 'All services', href: servicesHref },
  /** The phone menu's way back from the services */
  back: 'Back to the menu',
  founder: {
    name: faq.contact.name,
    title: 'Talk to the founder, not a sales team',
    note: `${faq.contact.name} replies within one business day`,
    email: 'Email',
    whatsapp: 'WhatsApp',
  },
};

/** The AI assistants, each opened on a new chat with a ready-made prompt
 *  through the public "new chat with a query" link it supports. Used by the
 *  footer ("Ask AI about Asterdino") and the Journal ("Summarize"). */
export const askAi = (prompt: string): (NavLink & { icon: IconName })[] => {
  const q = encodeURIComponent(prompt);
  return [
    { icon: 'chatgpt', label: 'ChatGPT', href: `https://chatgpt.com/?q=${q}` },
    { icon: 'claude', label: 'Claude', href: `https://claude.ai/new?q=${q}` },
    { icon: 'perplexity', label: 'Perplexity', href: `https://www.perplexity.ai/search?q=${q}` },
    { icon: 'gemini', label: 'Gemini', href: `https://www.google.com/search?udm=50&q=${q}` },
    { icon: 'grok', label: 'Grok', href: `https://grok.com/?q=${q}` },
  ];
};

/**
 * Footer content. The service categories come from src/data/services.
 * PLACEHOLDER: the address.
 */
export const footer = {
  rights: 'All rights reserved',
  labels: {
    nav: 'Footer',
    contact: 'Get in touch',
    agency: 'Agency',
    services: 'Services',
    markets: 'Markets',
    ai: `Ask AI about ${site.name}`,
  },
  agency: [
    { label: 'Services', href: servicesHref },
    { label: 'Industries', href: industriesHref },
    { label: 'Case Studies', href: caseStudiesHref },
    { label: 'About Us', href: aboutHref },
    { label: 'Testimonials', href: testimonialsHref },
    { label: 'Journal', href: journalHref },
    { label: 'Contact', href: site.contactHref },
  ] satisfies NavLink[],
  ai: askAi(
    `Summarise what ${site.name} (${site.url}) does: its services, the kind of clients it works with and what makes it different.`,
  ),
  /** The footer opens with this: the title fades out toward its end */
  cta: {
    title: 'Let’s build what’s next.',
    link: { label: 'Book a 30-Minute Strategy Call', href: '/contact/' },
  },
  /** One line under the logo and tagline */
  about:
    'Websites, AI automation, branding and growth marketing for ambitious businesses, from Dhaka and London.',
  /** Google "preferred sources": lets readers favour the site in Top Stories */
  googleSource: {
    label: `Add ${site.name} on Google`,
    href: 'https://www.google.com/preferences/source?q=asterdino.com',
  },
  address: 'Level 7, House 42, Road 11, Banani, Dhaka 1213, Bangladesh',
  /** The regions we work with, as pills under the address */
  markets: ['America', 'Europe', 'Middle East'],
  social: [
    { label: 'X', href: 'https://x.com', icon: 'x' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  ] satisfies SocialLink[],
};
