/**
 * The case studies: /case-studies/ and one page per project under it.
 *
 * Every case study is a `Project`. The five in the homepage's client
 * results come from `projects` in ./home.ts; `moreProjects` below adds the
 * rest. `caseStudies` is all of them, newest first.
 *
 * PLACEHOLDER: the clients, people, quotes and every figure here (results,
 * before / after numbers, timelines) are illustrative. Swap in real
 * projects and measured numbers before launch.
 */
import { caseStudiesHref, industries, projects, why, type Industry, type Project } from './home';
import { getCategory, type ServiceCategory } from './services';

/* ---------------------------------------------------------------------------
   More projects: case studies that aren't in the homepage's client results
   --------------------------------------------------------------------------- */
const moreProjects: Project[] = [
  {
    client: 'Northline Coffee',
    mark: 'leaf',
    title: 'Coffee Roaster Rebrand',
    category: 'Brand identity',
    year: '2026',
    headline: 'A roaster that outgrew its first logo, rebranded for the next ten years.',
    summary:
      'A new identity, packaging system and a refreshed Shopify store gave a fast-growing roaster one look across bags, cafés and the web, and a subscription offer customers stay on.',
    quote: {
      text: 'Our brand finally looks like the company we’ve become. Wholesale buyers take us seriously now.',
      name: 'Oliver Grant',
      role: 'Founder, Northline Coffee',
    },
    services: ['Brand identity', 'Packaging', 'Shopify refresh'],
    slug: 'coffee-roaster-rebrand',
    href: `${caseStudiesHref}coffee-roaster-rebrand/`,
    industry: 'ecommerce-retail',
    categories: ['brand-and-creative', 'websites-and-apps'],
    result: { value: '+27%', label: 'repeat orders' },
  },
  {
    client: 'Meridian Logistics',
    mark: 'stack',
    title: 'AI Inbox Assistant',
    category: 'AI automation',
    year: '2026',
    headline: 'An AI assistant that clears the shipping inbox before the team logs on.',
    summary:
      'An AI agent reads every incoming quote request and tracking query, answers the routine ones from live shipment data and hands the rest to the right person, already summarised in the CRM.',
    quote: {
      text: 'The AI assistant clears our inbox overnight. My team starts the day on real work, not on email.',
      name: 'Tanvir Hossain',
      role: 'COO, Meridian Logistics',
    },
    services: ['AI agent', 'Email triage', 'CRM automation'],
    slug: 'ai-inbox-assistant',
    href: `${caseStudiesHref}ai-inbox-assistant/`,
    industry: 'logistics-supply-chain',
    categories: ['ai-and-automation'],
    result: { value: '22 hrs', label: 'saved every week' },
  },
  {
    client: 'Kestrel Health',
    mark: 'wing',
    title: 'Website & CRM Rebuild',
    category: 'Website & automation',
    year: '2025',
    headline: 'A slow clinic website rebuilt into one that fills the diary.',
    summary:
      'We moved a sluggish WordPress site to a fast, accessible build, wired every form into the CRM with automatic follow-ups, and set up a monthly report the team actually reads.',
    quote: {
      text: 'They rebuilt our slow site, wired every form into our CRM and set up reporting we actually read.',
      name: 'Nadia Rahman',
      role: 'Head of Growth, Kestrel Health',
    },
    services: ['Website rebuild', 'CRM integration', 'Reporting'],
    slug: 'website-and-crm-rebuild',
    href: `${caseStudiesHref}website-and-crm-rebuild/`,
    industry: 'healthcare-wellness',
    categories: ['websites-and-apps', 'ai-and-automation', 'growth-marketing'],
    result: { value: '2×', label: 'enquiries from the site' },
  },
  {
    client: 'Monarch Estates',
    mark: 'diamond',
    title: 'Property Search Platform',
    category: 'Web app & website',
    year: '2024',
    headline: 'Property search that buyers enjoy and agents can act on.',
    summary:
      'Map-first search, saved alerts and listing pages built to rank locally turned casual browsers into booked viewings, with every lead routed to the right branch.',
    quote: {
      text: 'Buyers find the right home in a few clicks, and our agents get leads that are ready to talk.',
      name: 'Leila Haddad',
      role: 'Director, Monarch Estates',
    },
    services: ['Listing search', 'Lead capture', 'Local SEO'],
    slug: 'property-search-platform',
    href: `${caseStudiesHref}property-search-platform/`,
    industry: 'real-estate-property',
    categories: ['websites-and-apps', 'growth-marketing'],
    result: { value: '2.4×', label: 'qualified leads' },
  },
  {
    client: 'Orbital Hotels',
    mark: 'arch',
    title: 'Direct Booking Growth',
    category: 'Growth marketing',
    year: '2024',
    headline: 'Three boutique hotels taking bookings back from the big sites.',
    summary:
      'A faster booking engine, search campaigns on the hotels’ own names and guides that rank for every stay worth planning made booking direct the easy choice.',
    quote: {
      text: 'We pay far less commission to the booking sites now. Guests come straight to us.',
      name: 'Marco Bianchi',
      role: 'General Manager, Orbital Hotels',
    },
    services: ['Booking engine', 'Paid search', 'SEO content'],
    slug: 'direct-booking-growth',
    href: `${caseStudiesHref}direct-booking-growth/`,
    industry: 'travel-hospitality',
    categories: ['growth-marketing', 'websites-and-apps'],
    result: { value: '+55%', label: 'direct bookings' },
  },
];

/** Every case study, newest first (projects of the same year keep their order) */
export const caseStudies: Project[] = [...projects.items, ...moreProjects].sort(
  (a, b) => Number(b.year) - Number(a.year),
);

/** A case study by its slug; a wrong slug fails the build rather than the page */
export function getCaseStudy(slug: string): Project {
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown case study "${slug}"`);
  return project;
}

/** The industry a case study is for; a wrong slug fails the build */
export function industryOf(project: Project): Industry {
  const industry = industries.items.find((item) => item.slug === project.industry);
  if (!industry) throw new Error(`Unknown industry "${project.industry}" on "${project.slug}"`);
  return industry;
}

/** The service categories a case study covers, in menu order */
export const categoriesOf = (project: Project): ServiceCategory[] => project.categories.map(getCategory);

/* ---------------------------------------------------------------------------
   The page
   --------------------------------------------------------------------------- */
export const caseStudiesPage = {
  href: caseStudiesHref,
  seo: {
    title: 'Case Studies',
    description:
      'Websites, apps, brands and automations we’ve designed, built and shipped, and what they did for the business.',
  },
  eyebrow: 'Case Studies',
  title: 'Work that moves the numbers',
  lead: 'What we changed, what it did for the business, and what the client says now.',
  primary: { label: 'Start your project', href: '/contact/' },
  secondary: { label: 'Browse the work', href: '#work' },
  /** The hero's row of headline numbers (the track record from Why us) */
  stats: { label: 'Our track record', items: why.record.stats },
  /** The glass panel on each case study */
  more: 'More case studies',
};

/** The featured case study: its before / after numbers beside its image.
 *  Each figure's bar is drawn to scale against the larger of its two
 *  numbers; `change` is the plain-words verdict beside it. */
export const caseSpotlight = {
  slug: 'logistics-website-redesign',
  eyebrow: 'Featured case study',
  title: 'Three times the demo requests in ninety days',
  description:
    'Northwind’s site looked dated and buried its services. We rebuilt the story, the structure and the code, then measured what changed.',
  /** Beside the client and industry (read from the project) */
  timeline: '10 weeks',
  launched: 'March 2026',
  labels: { client: 'Client', industry: 'Industry', timeline: 'Timeline', launched: 'Launched' },
  results: {
    title: 'Before and after, 90 days on',
    before: 'Before',
    after: 'After',
    items: [
      { label: 'Demo requests a month', before: 14, after: 42, unit: '', change: '3× more' },
      { label: 'Mobile page load', before: 4.8, after: 1.1, unit: 's', change: '77% faster' },
      { label: 'Visitors leaving at once', before: 68, after: 39, unit: '%', change: '29 points fewer' },
    ],
  },
  action: 'Read the case study',
};

/** All case studies: the filter, the two views and the empty state.
 *  `count` and `results` build the line over the list. */
export const caseIndex = {
  eyebrow: 'All case studies',
  title: 'Browse the work',
  description:
    'Filter by what we did or the industry it was for, then switch between cards and a quick list.',
  filter: {
    label: 'Filter by service',
    all: 'All',
    industry: { label: 'Industry', all: 'All industries' },
  },
  view: { label: 'View', grid: 'Grid', list: 'List' },
  count: (n: number) => `${n} case ${n === 1 ? 'study' : 'studies'}`,
  /** The list's column heads */
  columns: { client: 'Client', project: 'Project', industry: 'Industry', result: 'Result', year: 'Year' },
  /** Names a card's link for screen readers */
  read: 'Read the case study:',
  empty: {
    title: 'Nothing here yet',
    text: 'No case study matches that service and industry. Try another pair, or see them all.',
    reset: 'Show all case studies',
  },
};

/** Client quotes in two gliding rows, each beside its project's result */
export const caseVoices = {
  eyebrow: 'Client voices',
  title: 'In their words, with the numbers',
  description: 'What clients told us after launch, beside the result their project delivered.',
  labels: {
    list: 'What clients say',
    pause: 'Pause the moving quotes',
    play: 'Play the moving quotes',
  },
};

/** The page's FAQ (the shared Faq section, with these questions).
 *  PLACEHOLDER: the answers are drafts; confirm the promises in them. */
export const caseFaq = {
  eyebrow: 'Questions',
  title: 'About our case studies',
  description: 'How we measure results, and what you can ask to see before you hire us.',
  items: [
    {
      question: 'Can I speak to one of these clients?',
      answer:
        'Yes. Once we’ve talked about your project, we’ll put you in touch with a past client in a similar business, with their permission.',
    },
    {
      question: 'How do you measure the results?',
      answer:
        'Before we start, we record a baseline from your analytics, CRM or booking system. We measure the same numbers again about 90 days after launch, and those are the figures you see here.',
    },
    {
      question: 'Are these results typical?',
      answer:
        'Every business starts from a different place, so we never promise a number up front. We do agree the measures that matter before we start, and report on them after launch.',
    },
    {
      question: 'Is there work you can’t show here?',
      answer:
        'Plenty. Some clients ask us to keep their projects private, and we’re happy to sign your NDA before the first call. Ask, and we’ll walk you through relevant work on a call.',
    },
    {
      question: 'My industry isn’t listed. Can you still help?',
      answer:
        'Very likely. Most of what makes a site sell or a process run itself carries across industries. Tell us about your business and we’ll show you the closest work we have.',
    },
  ],
};
