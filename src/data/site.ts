/**
 * Site-wide configuration: brand, contact details, navigation and footer.
 * Anything that appears on more than one page lives here.
 *
 * NOTE: phone, email and social URLs are placeholders — replace them with the
 * real Asterdino details before launch.
 */
import type { IconName } from '../lib/icons';
import { getService, serviceCategories, servicesHref } from './services';

export interface NavLink {
  label: string;
  href: string;
}

export interface MegaMenuService extends NavLink {
  icon: IconName;
  description: string;
}

export interface NavItem extends NavLink {
  /** Simple dropdown list */
  children?: NavLink[];
  /** Footer link shown below a simple dropdown */
  childrenCta?: NavLink;
  /** Rich mega menu (used by "Services") */
  mega?: {
    heading: string;
    services: MegaMenuService[];
    asideHeading: string;
    aside: NavLink[];
    cta: { title: string; text: string; link: NavLink };
  };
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
  primaryCta: { label: 'Talk to us', href: '/#contact' },
  /** The contact page */
  contactHref: '/contact/',
} as const;

export const navigation: NavItem[] = [
  {
    label: 'Services',
    href: servicesHref,
    mega: {
      heading: 'Our services',
      /* One tile per category, then the overview */
      services: [
        ...serviceCategories.map((category) => ({
          label: category.label,
          href: category.href,
          icon: category.icon,
          description: category.tagline,
        })),
        { label: 'All services', href: servicesHref, icon: 'layers', description: 'See everything we do' },
      ],
      asideHeading: 'Popular services',
      aside: [
        'business-corporate-websites',
        'ecommerce-development',
        'ai-agents-chatbots',
        'workflow-crm-automation',
        'logo-visual-identity',
        'search-engine-optimization',
      ].map((slug) => {
        const service = getService(slug);
        return { label: service.title, href: service.href };
      }),
      cta: {
        title: 'Not sure where to start?',
        text: 'We’ll review your current setup and recommend the right next step.',
        link: { label: 'Book a 30-Minute Strategy Call', href: '/#contact' },
      },
    },
  },
  { label: 'Work', href: '/#results' },
  {
    label: 'Industries',
    href: '/#industries',
    children: [
      { label: 'SaaS', href: '/#industries' },
      { label: 'Agencies', href: '/#industries' },
      { label: 'eCommerce', href: '/#industries' },
      { label: 'Healthcare', href: '/#industries' },
      { label: 'Finance', href: '/#industries' },
      { label: 'Real Estate', href: '/#industries' },
    ],
    childrenCta: { label: 'All industries', href: '/#industries' },
  },
  {
    label: 'About',
    href: '/#process',
    children: [
      { label: 'Who we are', href: '/#process' },
      { label: 'Process', href: '/#process' },
      { label: 'Testimonials', href: '/#testimonials' },
      { label: 'Design guide', href: '/design-guide' },
    ],
  },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: site.contactHref },
];

/* "Ask AI about Asterdino": each link opens the assistant with a ready-made
   prompt, using the public "new chat with a query" link each one supports */
const aiPrompt = encodeURIComponent(
  `Summarise what ${site.name} (${site.url}) does: its services, the kind of clients it works with and what makes it different.`,
);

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
    { label: 'Work', href: '/#results' },
    { label: 'Industries', href: '/#industries' },
    { label: 'Process', href: '/#process' },
    { label: 'Contact', href: site.contactHref },
  ] satisfies NavLink[],
  ai: [
    { icon: 'chatgpt', label: 'ChatGPT', href: `https://chatgpt.com/?q=${aiPrompt}` },
    { icon: 'claude', label: 'Claude', href: `https://claude.ai/new?q=${aiPrompt}` },
    { icon: 'perplexity', label: 'Perplexity', href: `https://www.perplexity.ai/search?q=${aiPrompt}` },
    { icon: 'gemini', label: 'Gemini', href: `https://www.google.com/search?udm=50&q=${aiPrompt}` },
    { icon: 'grok', label: 'Grok', href: `https://grok.com/?q=${aiPrompt}` },
  ] satisfies (NavLink & { icon: IconName })[],
  /** The footer opens with this: the title fades out toward its end */
  cta: {
    title: 'Let’s build what’s next.',
    link: { label: 'Book a 30-Minute Strategy Call', href: '/#contact' },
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
