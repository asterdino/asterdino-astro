/**
 * Site-wide configuration: brand, contact details, navigation and footer.
 * Anything that appears on more than one page lives here.
 *
 * NOTE: phone, email and social URLs are placeholders — replace them with the
 * real Asterdino details before launch.
 */
import type { IconName } from '../lib/icons';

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
  tagline: 'Web design & development studio',
  description:
    'Asterdino designs and builds fast, conversion-focused websites for ambitious brands — from strategy and UX to development, SEO and ongoing care.',
  url: 'https://asterdino.com',
  locale: 'en',
  themeColor: '#2F7EF7',
  responseTime: 'Typical response: 1 business day',
  contact: {
    phone: '+1 (234) 567-890',
    phoneHref: 'tel:+1234567890',
    email: 'hello@asterdino.com',
    emailHref: 'mailto:hello@asterdino.com',
    /** WhatsApp chat link: wa.me/<number in international format, digits only> */
    whatsappHref: 'https://wa.me/1234567890',
    /** Set a form endpoint (e.g. Formspree) to enable real submissions. */
    formEndpoint: '',
  },
  primaryCta: { label: 'Book a 30-Minute Strategy Call', href: '/#contact' },
} as const;

export const navigation: NavItem[] = [
  {
    label: 'Services',
    href: '/#services',
    mega: {
      heading: 'Core services',
      services: [
        { label: 'Web Design', href: '/#services', icon: 'layout', description: 'Interfaces that convert' },
        { label: 'Web Development', href: '/#services', icon: 'code', description: 'Fast, modern builds' },
        { label: 'E-commerce', href: '/#services', icon: 'bag', description: 'Stores that sell' },
        {
          label: 'SEO & Performance',
          href: '/#services',
          icon: 'gauge',
          description: 'Rank and load faster',
        },
        { label: 'Branding & Identity', href: '/#services', icon: 'pen', description: 'Look unmistakable' },
        { label: 'Care & Maintenance', href: '/#services', icon: 'shield', description: 'Always up to date' },
      ],
      asideHeading: 'What we build',
      aside: [
        { label: 'Marketing websites', href: '/#solutions' },
        { label: 'Online stores', href: '/#solutions' },
        { label: 'SaaS landing pages', href: '/#solutions' },
        { label: 'Web apps & portals', href: '/#solutions' },
        { label: 'Headless CMS builds', href: '/#solutions' },
        { label: 'Site migrations', href: '/#solutions' },
      ],
      cta: {
        title: 'Not sure where to start?',
        text: 'We’ll review your current site and recommend the right next step.',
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
  { label: 'Contact', href: '/#contact' },
];

/** A studio shown in the footer: flag image in public/flags/<flag>.svg */
export interface Studio {
  city: string;
  country: string;
  address: string[];
  flag: 'bd' | 'gb';
}

/* "Ask AI about Asterdino": each link opens the assistant with a ready-made
   prompt, using the public "new chat with a query" link each one supports */
const aiPrompt = encodeURIComponent(
  `Summarise what ${site.name} (${site.url}) does: its services, the kind of clients it works with and what makes it different.`,
);

/**
 * Footer content. The service menus come from `services` in src/data/home.ts.
 * PLACEHOLDER: the studio addresses and the legal company name.
 */
export const footer = {
  company: 'Asterdino Ltd.',
  madeIn: 'Made in Dhaka & London',
  labels: {
    nav: 'Footer',
    connect: 'Connect',
    studios: 'Our studios',
    agency: 'Agency',
    ai: `Ask AI about ${site.name}`,
    backToTop: 'Back to top',
  },
  agency: [
    { label: 'Services', href: '/#services' },
    { label: 'Work', href: '/#results' },
    { label: 'Industries', href: '/#industries' },
    { label: 'Process', href: '/#process' },
    { label: 'Contact', href: '/#contact' },
  ] satisfies NavLink[],
  ai: [
    { icon: 'chatgpt', label: 'ChatGPT', href: `https://chatgpt.com/?q=${aiPrompt}` },
    { icon: 'claude', label: 'Claude', href: `https://claude.ai/new?q=${aiPrompt}` },
    { icon: 'perplexity', label: 'Perplexity', href: `https://www.perplexity.ai/search?q=${aiPrompt}` },
    { icon: 'gemini', label: 'Gemini', href: `https://www.google.com/search?udm=50&q=${aiPrompt}` },
    { icon: 'grok', label: 'Grok', href: `https://grok.com/?q=${aiPrompt}` },
  ] satisfies (NavLink & { icon: IconName })[],
  /** Google "preferred sources": lets readers favour the site in Top Stories */
  googleSource: {
    label: `Add ${site.name} on Google`,
    href: 'https://www.google.com/preferences/source?q=asterdino.com',
  },
  studios: [
    {
      city: 'Dhaka',
      country: 'Bangladesh',
      address: ['Level 7, House 42, Road 11', 'Banani, Dhaka 1213'],
      flag: 'bd',
    },
    {
      city: 'London',
      country: 'United Kingdom',
      address: ['2nd Floor, 18 Clerkenwell Road', 'London EC1M 5PQ'],
      flag: 'gb',
    },
  ] satisfies Studio[],
  social: [
    { label: 'X', href: 'https://x.com', icon: 'x' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  ] satisfies SocialLink[],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookies', href: '/cookies' },
  ],
};
