/**
 * Homepage content. Section components are purely presentational and read
 * everything from here, so copy can be edited without touching markup.
 *
 * NOTE: client names, projects, testimonials and articles are placeholder
 * content — swap in real Asterdino work before launch.
 */
import type { IconName } from '../lib/icons';
import type { ArtVariant } from '../lib/art';

/* ---------------------------------------------------------------------------
   Hero
   --------------------------------------------------------------------------- */
export const hero = {
  eyebrow: 'Web design & development studio',
  titleLines: ['We build brands, launch websites', '& automate businesses.'],
  lead: 'Strategy, design, and development for brands that want to grow online.',
  primary: { label: 'Book a discovery call', href: '#contact' },
  secondary: { label: 'View our projects', href: '#projects' },
};

/* ---------------------------------------------------------------------------
   Client logos
   --------------------------------------------------------------------------- */
export type ClientMarkShape = 'peak' | 'petals' | 'fold' | 'wave' | 'orbit' | 'arch';

export const clients = {
  heading: 'Teams choose us for reliable delivery',
  logos: [
    { name: 'Northwind', mark: 'peak' },
    { name: 'Lumen & Co', mark: 'petals' },
    { name: 'Vertex Labs', mark: 'fold' },
    { name: 'Halcyon', mark: 'wave' },
    { name: 'Brightpath', mark: 'orbit' },
    { name: 'Orbital', mark: 'arch' },
  ] satisfies { name: string; mark: ClientMarkShape }[],
};

/* ---------------------------------------------------------------------------
   Services
   --------------------------------------------------------------------------- */
export interface Service {
  title: string;
  description: string;
  icon: IconName;
  href: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  items: Service[];
}

export const services = {
  eyebrow: 'What we do',
  title: 'Everything your brand needs to grow online',
  description:
    'Brand, websites, marketing and automation under one roof, so every part of your business works together.',
  categories: [
    {
      id: 'websites',
      label: 'Websites & Apps',
      items: [
        {
          title: 'Web Design',
          description: 'Conversion-focused interfaces crafted around your brand and your buyers.',
          icon: 'layout',
          href: '#contact',
        },
        {
          title: 'Web Development',
          description: 'Fast, accessible, scalable builds on modern frameworks like Astro.',
          icon: 'code',
          href: '#contact',
        },
        {
          title: 'E-commerce',
          description: 'Storefronts that make browsing effortless and checkout frictionless.',
          icon: 'bag',
          href: '#contact',
        },
        {
          title: 'Web Apps & Portals',
          description: 'Custom dashboards, client portals and tools your team actually enjoys using.',
          icon: 'app-window',
          href: '#contact',
        },
        {
          title: 'Landing Pages',
          description: 'Campaign pages built fast, tested often and tuned to convert.',
          icon: 'rocket',
          href: '#contact',
        },
        {
          title: 'CMS & Headless',
          description: 'Content setups your team can edit safely, from WordPress to headless CMS.',
          icon: 'layers',
          href: '#contact',
        },
      ],
    },
    {
      id: 'brand',
      label: 'Brand & Creative',
      items: [
        {
          title: 'Brand Strategy',
          description: 'Positioning, messaging and personality that set you apart from day one.',
          icon: 'target',
          href: '#contact',
        },
        {
          title: 'Logo & Identity',
          description: 'Logos, type and colour systems that make you instantly recognisable.',
          icon: 'pen',
          href: '#contact',
        },
        {
          title: 'Brand Guidelines',
          description: 'Clear rules and ready-made assets so every touchpoint stays on brand.',
          icon: 'book',
          href: '#contact',
        },
        {
          title: 'UI/UX Design',
          description: 'User flows, wireframes and prototypes tested before a line of code.',
          icon: 'pointer',
          href: '#contact',
        },
        {
          title: 'Copywriting',
          description: 'Website and campaign copy that is clear, persuasive and sounds like you.',
          icon: 'file-text',
          href: '#contact',
        },
        {
          title: 'Motion & Illustration',
          description: 'Animations and custom illustrations that bring your brand to life.',
          icon: 'film',
          href: '#contact',
        },
      ],
    },
    {
      id: 'growth',
      label: 'Growth Marketing',
      items: [
        {
          title: 'SEO',
          description: 'Technical, on-page and content SEO that compounds month after month.',
          icon: 'search',
          href: '#contact',
        },
        {
          title: 'Performance',
          description: 'Core Web Vitals tuning for pages that load fast on every device.',
          icon: 'gauge',
          href: '#contact',
        },
        {
          title: 'Conversion Optimisation',
          description: 'Research-led A/B tests that turn more visitors into leads and sales.',
          icon: 'chart-line',
          href: '#contact',
        },
        {
          title: 'Analytics & Tracking',
          description: 'Clean GA4, tag and event setups so every decision is backed by data.',
          icon: 'chart-bar',
          href: '#contact',
        },
        {
          title: 'Email Marketing',
          description: 'Newsletters and lifecycle flows that nurture leads into loyal customers.',
          icon: 'mail',
          href: '#contact',
        },
        {
          title: 'Content Marketing',
          description: 'Articles and resources that earn attention, links and trust.',
          icon: 'megaphone',
          href: '#contact',
        },
      ],
    },
    {
      id: 'automation',
      label: 'AI & Automation',
      items: [
        {
          title: 'Workflow Automation',
          description: 'Connect your tools and remove repetitive admin with Zapier, Make or n8n.',
          icon: 'workflow',
          href: '#contact',
        },
        {
          title: 'AI Chatbots & Assistants',
          description: 'Assistants trained on your content that answer, qualify and book 24/7.',
          icon: 'bot',
          href: '#contact',
        },
        {
          title: 'CRM & Integrations',
          description: 'Forms, CRM, payments and inboxes wired together without the copy-paste.',
          icon: 'plug',
          href: '#contact',
        },
        {
          title: 'Lead Automation',
          description: 'Instant follow-ups, scoring and routing so no enquiry goes cold.',
          icon: 'zap',
          href: '#contact',
        },
        {
          title: 'AI Content Workflows',
          description: 'On-brand drafting, tagging and publishing pipelines that save hours.',
          icon: 'sparkles',
          href: '#contact',
        },
        {
          title: 'Dashboards & Reporting',
          description: 'Live reports that pull your numbers together automatically.',
          icon: 'database',
          href: '#contact',
        },
      ],
    },
    {
      id: 'care',
      label: 'Care & Support',
      items: [
        {
          title: 'Care & Maintenance',
          description: 'Updates, fixes and backups so your site never falls behind.',
          icon: 'wrench',
          href: '#contact',
        },
        {
          title: 'Hosting & Monitoring',
          description: 'Fast, managed hosting with uptime alerts around the clock.',
          icon: 'cloud',
          href: '#contact',
        },
        {
          title: 'Security',
          description: 'Hardening, SSL and malware protection that keep you and your users safe.',
          icon: 'shield',
          href: '#contact',
        },
        {
          title: 'Ongoing Improvements',
          description: 'A monthly design and dev budget to keep shipping improvements.',
          icon: 'refresh',
          href: '#contact',
        },
        {
          title: 'Site Migrations',
          description: 'Move platforms or hosts without losing rankings, content or data.',
          icon: 'server',
          href: '#contact',
        },
        {
          title: 'Priority Support',
          description: 'A direct line to the team that built your site, with fast response times.',
          icon: 'messages',
          href: '#contact',
        },
      ],
    },
  ] satisfies ServiceCategory[],
};

/* ---------------------------------------------------------------------------
   Solutions ("See what's possible")
   --------------------------------------------------------------------------- */
export interface Solution {
  tags: [string, string];
  title: string;
  goal: string;
  build: string[];
  result: string;
}

export const solutions = {
  eyebrow: 'What we build',
  title: 'See what’s possible',
  description: 'Real scenarios we’ve shipped for teams like yours',
  rowLabels: { goal: 'Goal', build: 'Build', result: 'Result' },
  items: [
    {
      tags: ['Marketing', 'Astro'],
      title: 'Company Website',
      goal: 'Credibility & inbound leads',
      build: ['Strategy', 'Design', 'Launch'],
      result: 'Clear story. More qualified leads.',
    },
    {
      tags: ['Commerce', 'Shopify'],
      title: 'Online Store',
      goal: 'Sell direct, 24/7',
      build: ['Catalog', 'Checkout', 'Analytics'],
      result: 'Smoother checkout. Bigger baskets.',
    },
    {
      tags: ['SaaS', 'Product'],
      title: 'Product Landing Page',
      goal: 'Trial & demo sign-ups',
      build: ['Messaging', 'Design', 'A/B test'],
      result: 'Sharper pitch. More trials.',
    },
    {
      tags: ['Growth', 'SEO'],
      title: 'SEO Overhaul',
      goal: 'Organic visibility',
      build: ['Audit', 'Fix', 'Content'],
      result: 'Faster pages. Higher rankings.',
    },
    {
      tags: ['Brand', 'Identity'],
      title: 'Brand Refresh',
      goal: 'Stand out in the market',
      build: ['Logo', 'System', 'Guidelines'],
      result: 'One look. Everywhere.',
    },
    {
      tags: ['Internal', 'Portal'],
      title: 'Client Portal',
      goal: 'Self-service for customers',
      build: ['Auth', 'Dashboard', 'Integrations'],
      result: 'Fewer emails. Happier clients.',
    },
  ] satisfies Solution[],
};

/* ---------------------------------------------------------------------------
   Process
   --------------------------------------------------------------------------- */
export const process = {
  eyebrow: 'How we work',
  title: 'A process built for results',
  description:
    'Clear milestones, constant communication, and zero guesswork. Here’s how we get from idea to launch.',
  steps: [
    {
      title: 'Discovery & Strategy',
      text: 'We map your goals, audience and competitors, then define clear metrics for what success looks like.',
    },
    {
      title: 'UX + Visual Design',
      text: 'Sitemaps, wireframes and high-fidelity designs you can click through. You give feedback early and often.',
    },
    {
      title: 'Build + Test + QA',
      text: 'We develop in weekly iterations, test across devices and browsers, and audit accessibility and speed.',
    },
    {
      title: 'Launch + Measure + Grow',
      text: 'Go live confidently. We monitor performance, track conversions and keep improving based on data.',
    },
  ],
  talk: { label: 'Prefer to talk first?' },
};

/* ---------------------------------------------------------------------------
   Industries
   --------------------------------------------------------------------------- */
export interface Industry {
  title: string;
  text: string;
  art: ArtVariant;
}

export const industries = {
  eyebrow: 'Industries',
  title: 'Built for your industry',
  description: 'We tailor every site to your audience, goals and compliance needs',
  footnote: '* Every engagement is shaped around your market, your customers and your data requirements.',
  items: [
    {
      title: 'SaaS',
      text: 'Product-led sites that explain complex software simply and turn visitors into trials and demos.',
      art: 'bars',
    },
    {
      title: 'Agencies',
      text: 'Portfolio-driven websites that showcase your best work and make it easy for clients to say yes.',
      art: 'prism',
    },
    {
      title: 'eCommerce',
      text: 'Fast, beautiful storefronts with frictionless checkout, rich product pages and smart merchandising.',
      art: 'orbs',
    },
    {
      title: 'Healthcare',
      text: 'Accessible, trustworthy sites with clear booking journeys and privacy built in from day one.',
      art: 'rings',
    },
    {
      title: 'Finance',
      text: 'Credible, compliant websites that make complex products clear and build confidence at every step.',
      art: 'grid',
    },
    {
      title: 'Real Estate',
      text: 'Listing-rich sites with powerful search, beautiful galleries and lead capture that actually converts.',
      art: 'waves',
    },
  ] satisfies Industry[],
};

/* ---------------------------------------------------------------------------
   Projects (stacking cards)
   --------------------------------------------------------------------------- */
export type MockupLayout = 'corporate' | 'store' | 'saas' | 'health';
export type ProjectTint = 'blue' | 'sky' | 'mint' | 'lilac';

export interface Project {
  client: string;
  title: string;
  category: string;
  year: string;
  tags: string[];
  metric: { value: string; label: [string, string]; note: string };
  challenge: string;
  approach: string;
  outcome: string;
  url: string;
  href: string;
  tint: ProjectTint;
  mockup: MockupLayout;
}

export const projects = {
  eyebrow: 'Selected work',
  title: 'Featured projects',
  description: 'Real launches, real outcomes. We measure success by results, not deliverables.',
  cta: { label: 'View all projects', href: '#projects' },
  labels: { challenge: 'Challenge', approach: 'Approach', outcome: 'Outcome', view: 'View project' },
  items: [
    {
      client: 'Northwind',
      title: 'Logistics Website Redesign',
      category: 'Corporate website',
      year: '2026',
      tags: ['Website', 'Astro'],
      metric: { value: '148%', label: ['more', 'leads'], note: 'Qualified demo requests in 90 days.' },
      challenge:
        'An outdated site buried their best services and generated almost no qualified inbound leads.',
      approach:
        'New positioning, a clearer sitemap and a fast Astro build with conversion-focused page templates.',
      outcome: 'A site the sales team now sends proudly, with a measurable lift in demo requests.',
      url: 'northwind.co',
      href: '#contact',
      tint: 'blue',
      mockup: 'corporate',
    },
    {
      client: 'Lumen & Co',
      title: 'Skincare Storefront',
      category: 'E-commerce',
      year: '2026',
      tags: ['E-commerce', 'Shopify'],
      metric: { value: '2.3×', label: ['conversion', 'rate'], note: 'After launching the new storefront.' },
      challenge: 'A slow theme and clunky checkout were losing customers on mobile at the very last step.',
      approach: 'Custom Shopify theme, streamlined product pages, bundles and a one-page mobile checkout.',
      outcome: 'Higher conversion, bigger average orders and a brand that finally feels premium online.',
      url: 'lumenandco.com',
      href: '#contact',
      tint: 'sky',
      mockup: 'store',
    },
    {
      client: 'Vertex Labs',
      title: 'SaaS Marketing Site',
      category: 'Product website',
      year: '2025',
      tags: ['SaaS', 'Webflow'],
      metric: { value: '87%', label: ['more', 'trials'], note: 'Free-trial sign-ups quarter on quarter.' },
      challenge:
        'A technical product explained with technical jargon — visitors left before understanding the value.',
      approach:
        'Message-first rewrite, interactive product tours and a modular page system for the growth team.',
      outcome: 'Visitors get it in seconds, and the team ships new landing pages without developers.',
      url: 'vertexlabs.io',
      href: '#contact',
      tint: 'mint',
      mockup: 'saas',
    },
    {
      client: 'Halcyon Health',
      title: 'Clinic Booking Platform',
      category: 'Web app & website',
      year: '2025',
      tags: ['Healthcare', 'Web app'],
      metric: { value: '40%', label: ['fewer', 'calls'], note: 'Phone bookings moved to self-service.' },
      challenge: 'Patients could only book by phone, overwhelming front-desk staff during peak hours.',
      approach:
        'Accessible website plus an online booking flow integrated with their practice management system.',
      outcome: 'Front desk freed up, patients book in under a minute, and accessibility scores hit 100.',
      url: 'halcyonhealth.com',
      href: '#contact',
      tint: 'lilac',
      mockup: 'health',
    },
  ] satisfies Project[],
};

/* ---------------------------------------------------------------------------
   Testimonials
   --------------------------------------------------------------------------- */
export const testimonials = {
  title: 'What clients say',
  items: [
    {
      name: 'Alex Rivera',
      role: 'COO, Northwind',
      quote:
        'They didn’t just redesign our website; they rethought how we tell our story. Our sales team finally has a site they’re proud of.',
    },
    {
      name: 'Sarah Jenkins',
      role: 'Founder, Lumen & Co',
      quote:
        '“Finally, a studio that cares about conversion as much as aesthetics. The new store paid for itself in weeks.”',
    },
    {
      name: 'Michael Chen',
      role: 'VP Marketing, Vertex Labs',
      quote:
        '“They understood our complex product and turned it into a site that just works. Worth every penny.”',
    },
    {
      name: 'Priya Patel',
      role: 'Operations Lead, Halcyon Health',
      quote:
        'Accessible, fast and beautifully simple. Patients love booking online and our phones finally stopped ringing off the hook.',
    },
    {
      name: 'Daniel Okafor',
      role: 'CEO, Brightpath',
      quote:
        'Clear process, honest timelines and a launch with zero drama. We’ve already started our next project together.',
    },
  ],
};

/* ---------------------------------------------------------------------------
   Tech stack (simple-icons export names, without the `si` prefix)
   --------------------------------------------------------------------------- */
export const techStack = {
  title: 'Our stack',
  tools: [
    { name: 'Figma', icon: 'Figma' },
    { name: 'Astro', icon: 'Astro' },
    { name: 'React', icon: 'React' },
    { name: 'Next.js', icon: 'Nextdotjs' },
    { name: 'WordPress', icon: 'Wordpress' },
    { name: 'Shopify', icon: 'Shopify' },
    { name: 'Webflow', icon: 'Webflow' },
  ],
};

/* ---------------------------------------------------------------------------
   Contact
   --------------------------------------------------------------------------- */
export const contact = {
  eyebrow: 'Get started',
  title: 'Let’s talk about your project',
  intro: ['Book a discovery call or send us a message.', 'We’ll get back to you within one business day.'],
  callText:
    '30 minutes to explore your goals. No pitch, no pressure—just a focused conversation about your website.',
  benefits: [
    'Identify quick wins on your current site',
    'Discuss scope, stack and integrations',
    'Get a ballpark timeline and budget',
  ],
  formTitle: 'Schedule a discovery call',
  formText:
    'Tell us about your goals, and we’ll tailor our expertise to fit your needs. Fill out the form below, and we’ll get back to you soon.',
  subjects: [
    'Website design',
    'Website development',
    'E-commerce store',
    'SEO & performance',
    'Branding & identity',
    'Care & maintenance',
  ],
  privacyNote: 'We’ll only use your info to respond to your inquiry.',
  submitLabel: 'Send message',
  successMessage: 'Thanks! Your message is on its way — we’ll reply within one business day.',
};

/* ---------------------------------------------------------------------------
   FAQ
   --------------------------------------------------------------------------- */
export const faq = {
  eyebrow: 'FAQ',
  title: 'Common questions',
  description: 'Everything you need to know before we start working together.',
  items: [
    {
      question: 'How long does a typical website project take?',
      answer:
        'It depends on scope. A focused marketing site usually launches in 4–6 weeks; larger sites, stores and web apps take 8–12 weeks or more. We’ll give you a realistic timeline after discovery.',
    },
    {
      question: 'How much does a website cost?',
      answer:
        'Every project is scoped individually. After a short discovery call we send a fixed-price proposal with clear deliverables, so there are no surprises later.',
    },
    {
      question: 'Who owns the website you build?',
      answer:
        'You do. Code, designs and content all belong to you. We hand over full documentation and access, and we’re happy to keep supporting you after launch.',
    },
    {
      question: 'Can I update the content myself?',
      answer:
        'Yes. We set up an easy-to-use CMS tailored to your content, and we train your team so updating pages, posts and products never needs a developer.',
    },
    {
      question: 'Will my website be fast and SEO-friendly?',
      answer:
        'Performance and SEO are built in, not bolted on. We target excellent Core Web Vitals, semantic markup, structured data and accessibility from the first commit.',
    },
    {
      question: 'Can you work with our existing tools?',
      answer:
        'Absolutely. We integrate with your CRM, analytics, booking, payment and marketing tools, and collaborate seamlessly with in-house teams and vendors.',
    },
    {
      question: 'Do you offer ongoing maintenance?',
      answer:
        'Yes. Our care plans cover updates, monitoring, backups, security and continuous improvements, so your site stays fast, secure and effective.',
    },
    {
      question: 'What if we’re not sure what we need?',
      answer:
        'That’s exactly what discovery is for. We’ll review your current site, goals and audience, and recommend the highest-impact next step—whatever it is.',
    },
  ],
};

/* ---------------------------------------------------------------------------
   Blog
   --------------------------------------------------------------------------- */
export const blog = {
  eyebrow: 'From our blog',
  title: 'Articles & insights',
  cta: { label: 'All articles', href: '#blog' },
  readMore: 'Read more',
  posts: [
    {
      category: 'Development',
      title: 'Astro vs WordPress',
      excerpt:
        'A clear decision framework for when a static-first site wins—and when a traditional CMS still makes sense.',
      href: '#blog',
      art: 'prism',
    },
    {
      category: 'Launch & Ops',
      title: 'The Launch Checklist',
      excerpt:
        'What to verify before going live—redirects, analytics, forms, accessibility, performance and SEO basics.',
      href: '#blog',
      art: 'grid',
    },
    {
      category: 'Growth & Measurement',
      title: 'Measure What Matters',
      excerpt:
        'How to track website impact using conversion rate, lead quality and speed instead of vanity metrics.',
      href: '#blog',
      art: 'bars',
    },
  ] satisfies { category: string; title: string; excerpt: string; href: string; art: ArtVariant }[],
};
