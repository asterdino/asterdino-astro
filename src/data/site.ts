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
  themeColor: '#2A3BFF',
  responseTime: 'Typical response: 1 business day',
  contact: {
    phone: '+1 (234) 567-890',
    phoneHref: 'tel:+1234567890',
    email: 'hello@asterdino.com',
    emailHref: 'mailto:hello@asterdino.com',
    /** Set a form endpoint (e.g. Formspree) to enable real submissions. */
    formEndpoint: '',
  },
  primaryCta: { label: 'Book a discovery call', href: '/#contact' },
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
        link: { label: 'Book a discovery call', href: '/#contact' },
      },
    },
  },
  { label: 'Work', href: '/#projects' },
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
  {
    label: 'Resources',
    href: '/#blog',
    children: [
      { label: 'Articles & Insights', href: '/#blog' },
      { label: 'FAQ', href: '/#faq' },
    ],
    childrenCta: { label: 'All resources', href: '/#blog' },
  },
  { label: 'Contact', href: '/#contact' },
];

export const footer = {
  headline: 'Websites that ship & keep performing.',
  text: 'We design and build high-performing websites that help teams grow — not just look good.',
  columns: [
    {
      heading: 'Services',
      links: [
        { label: 'Web Design', href: '/#services' },
        { label: 'Web Development', href: '/#services' },
        { label: 'E-commerce', href: '/#services' },
        { label: 'SEO & Performance', href: '/#services' },
        { label: 'Care & Maintenance', href: '/#services' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'Who we are', href: '/#process' },
        { label: 'Projects', href: '/#projects' },
        { label: 'Process', href: '/#process' },
        { label: 'Design guide', href: '/design-guide' },
        { label: 'Contact', href: '/#contact' },
      ],
    },
  ],
  social: [
    { label: 'X', href: 'https://x.com', icon: 'x' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  ] satisfies SocialLink[],
  legal: [
    { label: 'Terms of service', href: '/terms' },
    { label: 'Privacy policy', href: '/privacy' },
    { label: 'Cookie policy', href: '/cookies' },
  ],
};
