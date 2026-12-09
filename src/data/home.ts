/**
 * Homepage content. Section components are purely presentational and read
 * everything from here, so text can be edited without touching markup.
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
  eyebrow: 'AI-Driven Solutions for Modern Business',
  /* **word** gets the marker that sweeps in under it after the title lands */
  titleLines: ['We build **brands**, launch **websites**', '& **automate** businesses.'],
  lead: 'Everything your business needs to stand out, convert leads, and run smarter.',
  primary: { label: 'Book a 30-Minute Strategy Call', href: '#contact' },
  secondary: { label: 'View projects', href: '#results' },
  /* Top right: the studio's live local time, the same for every visitor.
     `zone` is an IANA time zone; `place` shows under the time */
  clock: { label: 'Our local time', zone: 'Asia/Dhaka', place: 'Dhaka, Bangladesh' },
  /* Bottom right: the studio's mark, then avatars of these testimonial
     authors (photos from src/assets/testimonials, initials until then).
     Hovering or focusing one opens a card with their position, company and
     LinkedIn. PLACEHOLDER: the LinkedIn links point at the site's home.
     Under the avatars, the Fiverr rating, linking to the profile. */
  proof: {
    label: 'Some of our clients',
    linkedin: 'on LinkedIn',
    rating: {
      score: '5.0',
      outOf: 5,
      reviews: '250+ reviews on',
      platform: 'Fiverr',
      /** White wordmark for the blue hero; ratio is its width ÷ height */
      logo: '/brand/platforms/fiverr-white.svg',
      ratio: 87 / 27,
      href: 'https://www.fiverr.com/shahriar_nipun/',
      /** The link's name for screen readers */
      label: 'Rated 5.0 out of 5 from 250+ reviews on Fiverr',
    },
    people: [
      { name: 'Alex Rivera', position: 'COO', company: 'Northwind', linkedin: 'https://www.linkedin.com/' },
      {
        name: 'Sarah Jenkins',
        position: 'Founder',
        company: 'Lumen & Co',
        linkedin: 'https://www.linkedin.com/',
      },
      {
        name: 'Michael Chen',
        position: 'VP Marketing',
        company: 'Vertex Labs',
        linkedin: 'https://www.linkedin.com/',
      },
    ],
  },
};

/* ---------------------------------------------------------------------------
   Client logos
   --------------------------------------------------------------------------- */
export type ClientMarkShape =
  | 'peak'
  | 'petals'
  | 'fold'
  | 'wave'
  | 'orbit'
  | 'arch'
  | 'wing'
  | 'diamond'
  | 'hex'
  | 'leaf'
  | 'stack'
  | 'frame';

/** The first `slots` logos start on the wall; each slot then rolls to a logo
 *  from the rest every few seconds (src/scripts/client-wall.ts). */
export const clients = {
  heading: 'Teams choose us for reliable delivery',
  slots: 6,
  logos: [
    { name: 'Northwind', mark: 'peak' },
    { name: 'Lumen & Co', mark: 'petals' },
    { name: 'Vertex Labs', mark: 'fold' },
    { name: 'Halcyon', mark: 'wave' },
    { name: 'Brightpath', mark: 'orbit' },
    { name: 'Orbital', mark: 'arch' },
    { name: 'Kestrel', mark: 'wing' },
    { name: 'Monarch', mark: 'diamond' },
    { name: 'Cobalt', mark: 'hex' },
    { name: 'Fernway', mark: 'leaf' },
    { name: 'Stackwise', mark: 'stack' },
    { name: 'Quanta', mark: 'frame' },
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
  title: 'Everything your business needs to grow online',
  description:
    'From branding to intelligent automation, we bring everything together to help your business grow.',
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
/** One step of a scenario's flow: what happens, with an icon. */
export interface AiFlowStep {
  label: string;
  icon: IconName;
}

/**
 * An everyday problem a business owner recognises, and what AI does about
 * it. The middle flow step is always the AI step (drawn as the glowing one).
 */
export interface AiScenario {
  /** The problem as an owner would say it: the tab label */
  pain: string;
  /** How it goes today: shown struck through */
  today: string;
  /** The AI fix, in one line: the headline */
  fix: string;
  /** The service that delivers it */
  service: string;
  serviceIcon: IconName;
  /** Trigger → AI step → result */
  flow: [AiFlowStep, AiFlowStep, AiFlowStep];
  outcome: string;
}

export const solutions = {
  eyebrow: 'Practical AI, no hype',
  title: 'See what AI can do for your business',
  description: 'Choose what slows your team down and explore how AI can help automate it.',
  question: 'What eats most of your week?',
  /** Line under the card, for problems the examples don't cover */
  talk: {
    label: 'Your bottleneck isn’t on the list?',
    link: { label: 'Book a free AI consultation', href: '#contact' },
  },
  labels: {
    tabs: 'Everyday problems AI can solve',
    today: 'Today:',
    flow: 'How it works',
    plan: { label: 'Plan this with us', href: '#contact' },
    pause: 'Pause the examples',
    play: 'Play the examples',
  },
  scenarios: [
    {
      pain: 'Repeating the same answers',
      today: 'You reply to the same questions by hand, all day long.',
      fix: 'An assistant trained on your business answers instantly, day or night.',
      service: 'AI Agents & Chatbots',
      serviceIcon: 'bot',
      flow: [
        { label: 'A customer asks a question at 11\u00A0pm', icon: 'messages' },
        { label: 'AI checks your FAQs, prices and calendar', icon: 'sparkles' },
        { label: 'Answer sent and a call booked', icon: 'calendar' },
      ],
      outcome: 'Replies in seconds, even while you sleep.',
    },
    {
      pain: 'Chasing leads',
      today: 'New leads sit in an inbox until someone has time to look.',
      fix: 'Every lead is scored, researched and followed up within minutes.',
      service: 'AI Automation',
      serviceIcon: 'workflow',
      flow: [
        { label: 'Someone fills in your contact form', icon: 'pointer' },
        { label: 'AI scores the lead and researches the company', icon: 'sparkles' },
        { label: 'Hot leads land in your CRM with a draft reply', icon: 'target' },
      ],
      outcome: 'No lead goes cold, and your team calls the right ones first.',
    },
    {
      pain: 'Copy-pasting data',
      today: 'Someone retypes invoices and orders from one system into another.',
      fix: 'AI reads the documents and fills in your tools for you.',
      service: 'AI Integrations',
      serviceIcon: 'plug',
      flow: [
        { label: 'An invoice arrives by email', icon: 'mail' },
        { label: 'AI reads the PDF and checks the numbers', icon: 'sparkles' },
        { label: 'Entered into your accounts, ready to approve', icon: 'database' },
      ],
      outcome: 'Hours of data entry gone, with fewer typos.',
    },
    {
      pain: 'Guessing what works',
      today: 'Your numbers live in five dashboards and nobody joins them up.',
      fix: 'AI pulls it all together and tells you what changed, and why.',
      service: 'Data & Insights',
      serviceIcon: 'chart-line',
      flow: [
        { label: 'Sales, ads and website data', icon: 'layers' },
        { label: 'AI spots the trends and the outliers', icon: 'sparkles' },
        { label: 'A plain-English report every Monday', icon: 'file-text' },
      ],
      outcome: 'Decisions based on numbers, not hunches.',
    },
    {
      pain: 'Visitors who don’t buy',
      today: 'Visitors search your site, find nothing useful and leave.',
      fix: 'Your site understands what people mean and shows the right thing first.',
      service: 'AI-Powered Websites',
      serviceIcon: 'app-window',
      flow: [
        { label: 'A visitor types “gift for a runner”', icon: 'search' },
        { label: 'AI understands what they are after', icon: 'sparkles' },
        { label: 'The right products, on the first try', icon: 'bag' },
      ],
      outcome: 'More visitors find what they came for.',
    },
    {
      pain: 'Not sure where to start',
      today: 'You know AI matters, but not where it fits in your business.',
      fix: 'We map how your week runs and show where AI pays off first.',
      service: 'AI Consultation',
      serviceIcon: 'brain',
      flow: [
        { label: 'A relaxed 45-minute call', icon: 'phone-call' },
        { label: 'We map your workflows and find the quick wins', icon: 'sparkles' },
        { label: 'A phased plan with costs and expected returns', icon: 'rocket' },
      ],
      outcome: 'A clear first step, without the guesswork.',
    },
  ] satisfies AiScenario[],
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
      title: 'Discovery + Strategy + Planning',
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
  /** The industry's page (placeholders until the pages exist) */
  href: string;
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
      href: '/industries/saas',
    },
    {
      title: 'Agencies',
      text: 'Portfolio-driven websites that showcase your best work and make it easy for clients to say yes.',
      art: 'prism',
      href: '/industries/agencies',
    },
    {
      title: 'eCommerce',
      text: 'Fast, beautiful storefronts with frictionless checkout, rich product pages and smart merchandising.',
      art: 'orbs',
      href: '/industries/ecommerce',
    },
    {
      title: 'Healthcare',
      text: 'Accessible, trustworthy sites with clear booking journeys and privacy built in from day one.',
      art: 'rings',
      href: '/industries/healthcare',
    },
    {
      title: 'Finance',
      text: 'Credible, compliant websites that make complex products clear and build confidence at every step.',
      art: 'grid',
      href: '/industries/finance',
    },
    {
      title: 'Real Estate',
      text: 'Listing-rich sites with powerful search, beautiful galleries and lead capture that actually converts.',
      art: 'waves',
      href: '/industries/real-estate',
    },
  ] satisfies Industry[],
};

/* ---------------------------------------------------------------------------
   Projects: shown in the client results tabs, under the services
   --------------------------------------------------------------------------- */
export interface Project {
  client: string;
  /** Logo glyph on the client results tab */
  mark: ClientMarkShape;
  title: string;
  category: string;
  year: string;
  /** Client results: the outcome in one sentence, a short story and a quote */
  headline: string;
  summary: string;
  quote: { text: string; name: string; role: string };
  /** What we delivered, shown as tags in the client results */
  services: string[];
  /** The project's details page (its image links there) */
  href: string;
}

/** Client results: one tab per project, logos along the bottom. */
export const results = {
  eyebrow: 'Selected Work',
  title: 'Products we’ve designed, built, and shipped',
  description: 'What we changed, what it did for the business, and what the client says now.',
  labels: {
    tabs: 'Client projects',
    services: 'What we delivered',
    view: 'View the project:',
    previous: 'Previous project',
    next: 'Next project',
    pause: 'Pause the project slideshow',
    play: 'Play the project slideshow',
  },
};

export const projects = {
  items: [
    {
      client: 'Northwind',
      mark: 'peak',
      title: 'Logistics Website Redesign',
      category: 'Corporate website',
      year: '2026',
      headline: 'A logistics brand that finally sells as well as it ships.',
      summary:
        'We rebuilt the positioning, sitemap and page templates on a fast Astro build, so freight buyers reach the right service and book a demo without waiting on a sales call.',
      quote: {
        text: 'Our sales team used to apologise for the website. Now it’s the first link they send.',
        name: 'Alex Rivera',
        role: 'COO, Northwind',
      },
      services: ['Positioning', 'Site architecture', 'Astro build'],
      href: '/work/logistics-website-redesign',
    },
    {
      client: 'Lumen & Co',
      mark: 'petals',
      title: 'Skincare Storefront',
      category: 'E-commerce',
      year: '2026',
      headline: 'A premium skincare brand with a checkout to match.',
      summary:
        'A custom Shopify theme, richer product pages and a one-page mobile checkout turned last-step drop-offs into orders, while smart bundles lifted the average basket.',
      quote: {
        text: 'The store finally feels like the product. Customers tell us buying from us is a pleasure.',
        name: 'Sarah Jenkins',
        role: 'Founder, Lumen & Co',
      },
      services: ['Shopify theme', 'Product pages', 'Checkout UX'],
      href: '/work/skincare-storefront',
    },
    {
      client: 'Vertex Labs',
      mark: 'fold',
      title: 'SaaS Marketing Site',
      category: 'Product website',
      year: '2025',
      headline: 'Complex software, understood in the first five seconds.',
      summary:
        'A message-first rewrite, interactive product tours and a modular page system mean visitors see the value fast, and the growth team ships new pages without a developer.',
      quote: {
        text: 'We launch a landing page in an afternoon now. The trials followed the clarity.',
        name: 'Michael Chen',
        role: 'VP Marketing, Vertex Labs',
      },
      services: ['Messaging', 'Product tours', 'Webflow system'],
      href: '/work/saas-marketing-site',
    },
    {
      client: 'Halcyon Health',
      mark: 'wave',
      title: 'Clinic Booking Platform',
      category: 'Web app & website',
      year: '2025',
      headline: 'Booking an appointment now takes under a minute.',
      summary:
        'An accessible website and an online booking flow wired into the practice system moved routine bookings off the phone and gave the front desk its mornings back.',
      quote: {
        text: 'Patients book themselves, the phones are quiet, and our accessibility score is a perfect 100.',
        name: 'Priya Patel',
        role: 'Operations Lead, Halcyon Health',
      },
      services: ['Accessibility', 'Booking flow', 'Integrations'],
      href: '/work/clinic-booking-platform',
    },
    {
      client: 'Brightpath',
      mark: 'orbit',
      title: 'Online Learning Platform',
      category: 'Web app & website',
      year: '2025',
      headline: 'A course catalogue students finish, not just start.',
      summary:
        'A clearer course catalogue, guided enrolment and a learner dashboard that shows progress at a glance turned a confusing signup into a path students actually complete.',
      quote: {
        text: 'Enrolments are up, support tickets are down, and students finally know what to do next.',
        name: 'Daniel Okafor',
        role: 'CEO, Brightpath',
      },
      services: ['Course catalogue', 'Enrolment flow', 'Learner dashboard'],
      href: '/work/online-learning-platform',
    },
  ] satisfies Project[],
};

/* ---------------------------------------------------------------------------
   Video reviews (under the client results)
   PLACEHOLDER: the people and quotes are fictional and the clips are test
   videos. Put real files in public/videos/ and set `src` (e.g.
   '/videos/nadia.mp4') and ideally `poster` (a still, e.g. '/videos/nadia.jpg').
   --------------------------------------------------------------------------- */
export interface VideoReview {
  name: string;
  role: string;
  quote: string;
  src: string;
  poster?: string;
}

export const videoReviews = {
  eyebrow: 'Client stories',
  title: 'Don’t just take our word for it.',
  description:
    'Hear directly from the people we’ve worked with and the difference we’ve made to their businesses.',
  labels: {
    list: 'Client video reviews',
    close: 'Close and return to all stories',
    cue: 'Play',
  },
  items: [
    {
      name: 'Nadia Rahman',
      role: 'Head of Growth, Kestrel Health',
      quote:
        'They rebuilt our slow WordPress site, wired every form into our CRM and set up reporting we actually read.',
      src: 'https://d20nq15pdc4uu8.cloudfront.net/Recreate+Ai+Update+Review+Video.mp4', // TEST video — replace
    },
    {
      name: 'Oliver Grant',
      role: 'Founder, Northline Coffee',
      quote: 'Our brand finally looks like the company we’ve become.',
      src: 'https://d20nq15pdc4uu8.cloudfront.net/Empressa+Ai+Upate+Review+Video+twitter.mp4', // TEST video — replace
    },
    {
      name: 'Tanvir Hossain',
      role: 'COO, Meridian Logistics',
      quote: 'The AI assistant clears our inbox overnight.',
      src: 'https://d20nq15pdc4uu8.cloudfront.net/Nashrr+update+Review+Video.mp4', // TEST video — replace
    },
  ] as VideoReview[],
};

/* ---------------------------------------------------------------------------
   Why Asterdino
   --------------------------------------------------------------------------- */
/** One line of the comparison: working with the studio (title, then a muted
 *  aside), and opposite it, on the same line, the usual alternative. */
export interface WhyRow {
  title: string;
  detail: string;
  without: string;
}

/** A headline number in the track record row */
export interface WhyStat {
  value: string;
  label: string;
}

/** Under the video reviews: a with / without comparison, then the track
 *  record. That row has a dark notched card linking to the testimonials,
 *  headline numbers, the average rating with the platforms it comes from,
 *  and a strip of quotes taken from `testimonials`.
 *  Card photo: src/assets/why/record.jpg (see the README there).
 *  PLACEHOLDER: the 14 countries, 98% and 4.9 rating are illustrative. */
export const why = {
  eyebrow: 'Why Asterdino',
  title: 'In-house hire, freelancer, or Asterdino?',
  description:
    'Pick Asterdino if you want a design and development team that researches first and delivers investor-ready work in days, not months.',
  compare: {
    us: 'With Asterdino',
    them: 'Without Asterdino',
    /* The switch that picks a side on phones */
    switch: { label: 'Compare', us: 'Asterdino', them: 'Others' },
    rows: [
      {
        title: 'Agency quality, without agency prices',
        detail: 'a fixed quote you can plan around',
        without: 'Big-agency fees and invoices that keep growing',
      },
      {
        title: 'Senior from day one',
        detail: 'senior designers and developers on every project',
        without: 'Hand-offs to whoever is free that week',
      },
      {
        title: 'Your team, your timeline, full transparency',
        detail: 'weekly updates and a shared project board',
        without: 'Missed deadlines and silence between invoices',
      },
      {
        title: 'Support long after launch',
        detail: '30 days of free fixes, then care plans',
        without: 'Freelancers who vanish once they’re paid',
      },
      {
        title: 'Websites built to win customers',
        detail: 'custom design, fast code, SEO ready',
        without: 'Template sites that look fine but never sell',
      },
      {
        title: 'A brand people remember',
        detail: 'logo, identity and guidelines',
        without: 'A patchwork of logos, fonts and colours',
      },
      {
        title: 'AI that saves you real hours',
        detail: 'chatbots, lead follow-up and reporting',
        without: 'AI hype with nothing you can actually use',
      },
      {
        title: 'Marketing that keeps leads coming',
        detail: 'SEO, analytics and conversion tweaks',
        without: 'A launch, then nobody finds the site',
      },
    ] as WhyRow[],
  },
  record: {
    title: 'Trusted by clients in 14 countries',
    text: 'From local shops to funded startups',
    reviews: { label: 'Read reviews', href: '#testimonials' },
    stats: [
      { value: '08+', label: 'Years designing and building for the web' },
      { value: '$3.2M', label: 'Revenue generated by products we’ve built' },
      { value: '75+', label: 'Projects delivered for clients worldwide' },
      { value: '98%', label: 'Projects delivered on the agreed date' },
    ] as WhyStat[],
    /** Average rating, and the platforms (from `testimonials.platforms`)
     *  whose logos sit beside it */
    rating: {
      score: '4.9',
      outOf: 5,
      platforms: ['Clutch', 'Fiverr Pro', 'Upwork'] as ReviewPlatform[],
    },
    labels: {
      stats: 'Our track record',
      rating: 'Average client rating',
      outOf: 'out of',
      platforms: 'Rated on',
      quotes: 'From our client reviews',
    },
  },
};

/* ---------------------------------------------------------------------------
   Testimonials
   --------------------------------------------------------------------------- */
/* PLACEHOLDER platforms: wordmarks in public/brand/platforms; `ratio` is each
   file's viewBox width / height, so every logo keeps its true proportions */
const reviewPlatforms = [
  { name: 'Clutch', logo: '/brand/platforms/clutch.svg', ratio: 405.7 / 115 },
  { name: 'Upwork', logo: '/brand/platforms/upwork.svg', ratio: 1029 / 285.2 },
  { name: 'Fiverr Pro', logo: '/brand/platforms/fiverr-pro.svg', ratio: 139 / 34 },
] as const;

export type ReviewPlatform = (typeof reviewPlatforms)[number]['name'];

/** A testimonial quote marks its key phrases with **double asterisks**: those
 *  read bold, over a marker stroke.
 *  `company` must match a name in `clients.logos` (its mark shows on the card).
 *  `source` is the platform the review was left on; `date` is when it was
 *  given, as YYYY-MM (shown as e.g. "Mar 2026"). */
export interface Testimonial {
  name: string;
  role: string;
  company: string;
  source: ReviewPlatform;
  date: `${number}-${number}`;
  quote: string;
}

/** Flat carousel: the card in front is brand blue, the rest off-white.
 *  PLACEHOLDER: the people, quotes, platforms and dates are fictional. */
export const testimonials = {
  eyebrow: 'Client testimonials',
  title: 'Feedback from businesses like yours',
  description: 'A few words from the people we’ve had the pleasure of working with.',
  labels: {
    list: 'Client testimonials',
    previous: 'Previous testimonial',
    next: 'Next testimonial',
    /** "Review on <platform>", on each card */
    source: 'Review on',
  },
  platforms: reviewPlatforms,
  items: [
    {
      name: 'Alex Rivera',
      role: 'COO, Northwind',
      company: 'Northwind',
      source: 'Clutch',
      date: '2026-03',
      quote:
        'They didn’t just redesign our website; they **rethought how we tell our story**. Our sales team finally has **a site they’re proud of**.',
    },
    {
      name: 'Sarah Jenkins',
      role: 'Founder, Lumen & Co',
      company: 'Lumen & Co',
      source: 'Upwork',
      date: '2026-01',
      quote:
        'Finally, a studio that cares about **conversion as much as aesthetics**. The new store **paid for itself in weeks**.',
    },
    {
      name: 'Michael Chen',
      role: 'VP Marketing, Vertex Labs',
      company: 'Vertex Labs',
      source: 'Fiverr Pro',
      date: '2025-11',
      quote:
        'They understood our complex product and turned it into **a site that just works**. Worth every penny.',
    },
    {
      name: 'Priya Patel',
      role: 'Operations Lead, Halcyon Health',
      company: 'Halcyon',
      source: 'Clutch',
      date: '2025-09',
      quote:
        'Accessible, fast and beautifully simple. **Patients love booking online** and our phones finally stopped ringing off the hook.',
    },
    {
      name: 'Daniel Okafor',
      role: 'CEO, Brightpath',
      company: 'Brightpath',
      source: 'Upwork',
      date: '2025-06',
      quote:
        '**Clear process, honest timelines** and a launch with zero drama. We’ve already started **our next project together**.',
    },
  ] satisfies Testimonial[],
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
  title: 'Talk to an expert, not sales',
  intro: [
    'Book a 30-minute strategy call or send us a message.',
    'We’ll get back to you within one business day.',
  ],
  callText:
    '30 minutes to explore your goals. No pitch, no pressure—just a focused conversation about your website.',
  benefits: [
    'Identify quick wins on your current site',
    'Discuss scope, stack and integrations',
    'Get a ballpark timeline and budget',
  ],
  /* The form card. Its service pills are the category labels of `services` above. */
  form: {
    fields: {
      name: { label: 'Your name', placeholder: 'Enter your name' },
      email: { label: 'Your email', placeholder: 'you@company.com' },
      service: { label: 'Services needed', hint: 'Pick all that apply' },
      budget: { label: 'Tentative budget' },
      details: {
        label: 'Project details',
        placeholder: 'Your goal, your timeline, anything we should know',
      },
    },
    /** Order of the service pills, by `services` category id */
    serviceOrder: ['websites', 'automation', 'brand', 'growth', 'care'],
    budgets: ['<$2k', '$2k–$5k', '$5k–$10k', '$10k–$20k', 'Not sure'],
    attach: {
      title: 'Attach a brief, mockup or idea',
      hint: 'Optional · up to 3 files, 10 MB total · PDF, Office, images or ZIP',
      remove: 'Remove',
      maxFiles: 3,
      maxBytes: 10 * 1024 * 1024,
      accept: '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.key,.txt,.png,.jpg,.jpeg,.gif,.webp,.svg,.zip',
      tooMany: 'You can attach up to 3 files.',
      tooBig: 'Attachments can be 10 MB in total.',
      badType: 'That file type isn’t supported. Try PDF, Office, an image or ZIP.',
    },
    consent: {
      text: 'By submitting, you agree to be contacted about your request. See our',
      terms: { label: 'Terms', href: '/terms' },
      privacy: { label: 'Privacy Policy', href: '/privacy' },
    },
  },
  submitLabel: 'Send message',
  successMessage: 'Thanks! Your message is on its way — we’ll reply within one business day.',
};

/* ---------------------------------------------------------------------------
   FAQ
   --------------------------------------------------------------------------- */
export const faq = {
  eyebrow: 'FAQ',
  title: 'Frequently asked questions',
  description: 'Everything you need to know before we start working together.',
  /** PLACEHOLDER person. Photo: src/assets/team/<slugified name>.jpg (see the
   *  README there); without one the card shows their initials. */
  contact: {
    name: 'Shahriar',
    role: 'Founder & Creative Director',
    greeting: 'Need a little more clarity?',
    message:
      'Skip the form and talk to me directly. I’ll give you a straight answer, usually within the hour.',
    whatsappLabel: 'Chat on WhatsApp',
    /** Pre-filled first message in WhatsApp */
    whatsappText: 'Hi Shahriar, I have a question about a website project.',
    emailLabel: 'Prefer to email?',
  },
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
