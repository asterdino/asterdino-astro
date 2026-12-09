/** Growth Marketing: the category page and its four service pages. */
import type { CategoryContent } from './types';

export const growth: CategoryContent = {
  slug: 'growth-marketing',
  label: 'Growth Marketing',
  icon: 'chart-line',
  summary: 'SEO, paid ads and funnels that bring in steady leads and sales.',
  action: 'Explore growth marketing',
  tagline: 'Get found and chosen',
  seo: {
    title: 'Growth Marketing Services: SEO, Ads & CRO',
    description:
      'Growth marketing that brings steady leads: SEO, conversion rate optimisation, Google and Meta ads, lead generation funnels and landing pages, all measured.',
  },
  headline: 'Growth marketing that keeps leads coming',
  lead: 'A great website only works if people find it and act. We bring the right visitors in through search and ads, then turn more of them into leads and customers.',
  offer: {
    title: 'Get found, get chosen, get paid',
    description:
      'Pick one channel or combine them. Every service is tracked, so you see exactly what each one returns.',
  },
  process: {
    title: 'Growth you can measure',
    steps: [
      {
        title: 'Audit and baseline',
        text: 'We review your analytics, channels and competitors, and agree the numbers we will move.',
      },
      {
        title: 'Plan',
        text: 'A focused plan with the channels, pages and tests most likely to pay off first.',
      },
      {
        title: 'Launch',
        text: 'Campaigns, content and page changes go live, tracked from first click to customer.',
      },
      {
        title: 'Report and refine',
        text: 'Monthly reports in plain English, then we double down on what works.',
      },
    ],
  },
  faqs: [
    {
      question: 'How soon will we see results?',
      answer:
        'Paid ads and landing page improvements can show results within weeks. SEO compounds more slowly, usually over three to six months. We set realistic expectations for each channel up front.',
    },
    {
      question: 'Do you lock us into long contracts?',
      answer:
        'No. After the initial setup, most growth work runs month to month, because we would rather keep you with results than with contracts.',
    },
    {
      question: 'How do you report on performance?',
      answer:
        'You get a live dashboard and a monthly summary that explains what changed, why, and what we are doing next, in plain language.',
    },
  ],
  services: [
    {
      slug: 'search-engine-optimization',
      title: 'Search Engine Optimization',
      icon: 'search',
      summary: 'Technical, on-page and content SEO that grows organic traffic month after month.',
      action: 'Climb the rankings',
      seo: {
        title: 'SEO Services: Technical, On-Page & Content',
        description:
          'SEO services that grow organic traffic and leads: technical audits, keyword research, on-page optimisation, content strategy, local SEO and link building.',
      },
      headline: 'Search engine optimization that brings in customers',
      lead: 'Rank for the searches your customers make. We fix what holds your site back, build pages that answer real questions and earn the authority to compete.',
      includes: [
        {
          title: 'Technical SEO audit',
          text: 'Crawling, indexing, speed, structured data and errors found and fixed.',
        },
        {
          title: 'Keyword research',
          text: 'The searches your buyers make, sorted by intent, volume and how winnable they are.',
        },
        {
          title: 'On-page optimisation',
          text: 'Titles, headings, content and internal links tuned for each target page.',
        },
        {
          title: 'Content strategy',
          text: 'A plan of pages and articles that answer real questions and attract qualified traffic.',
        },
        {
          title: 'Local SEO',
          text: 'Your Google Business Profile, local pages and citations, so you show up in your area.',
        },
        {
          title: 'Authority building',
          text: 'Digital PR and genuine links from relevant sites, never spammy shortcuts.',
        },
      ],
      outcomes: [
        'More visitors from search, without paying per click',
        'Rankings for the terms that bring buyers, not just browsers',
        'Visibility in AI search answers as well as on Google',
        'Monthly reports that tie rankings to leads',
      ],
      tools: [
        'Google Search Console',
        'Ahrefs',
        'Semrush',
        'Screaming Frog',
        'Google Analytics 4',
        'PageSpeed Insights',
      ],
      faqs: [
        {
          question: 'How long does SEO take to work?',
          answer:
            'Technical fixes can lift rankings within weeks, but meaningful growth usually takes three to six months, and it keeps compounding after that. We share early wins and progress every month.',
        },
        {
          question: 'Do you guarantee first place on Google?',
          answer:
            'No honest agency can, because Google controls the rankings. What we promise is proven methods, clear reporting and steady work on the things that move rankings.',
        },
        {
          question: 'Do you optimise for AI search like ChatGPT?',
          answer:
            'Yes. Clear, well-structured content, structured data and a strong reputation help you appear in AI answers as well as in classic search results.',
        },
      ],
    },
    {
      slug: 'conversion-rate-optimization',
      title: 'Conversion Rate Optimization',
      icon: 'chart-bar',
      summary: 'Research-led tests that turn more of your visitors into leads and sales.',
      action: 'Turn visits into sales',
      seo: {
        title: 'Conversion Rate Optimization (CRO) Services',
        description:
          'Turn more visitors into customers with research-led CRO: analytics and heatmap analysis, user testing, A/B tests and landing page improvements.',
      },
      headline: 'Conversion rate optimization that grows sales from the same traffic',
      lead: 'More traffic is expensive; converting more of the visitors you already have is not. We find where people drop off, test better versions and keep what wins.',
      includes: [
        {
          title: 'Analytics review',
          text: 'Funnels and drop-off points in your data, with tracking gaps checked first.',
        },
        {
          title: 'Heatmaps and recordings',
          text: 'See where visitors click, scroll and get stuck on your key pages.',
        },
        {
          title: 'User research',
          text: 'Surveys and user tests that reveal the doubts stopping people from buying.',
        },
        {
          title: 'Test roadmap',
          text: 'Ideas ranked by expected impact and effort, so the biggest wins come first.',
        },
        {
          title: 'A/B testing',
          text: 'Design and copy variations tested properly, with results you can trust.',
        },
        {
          title: 'Checkout and form fixes',
          text: 'Shorter forms, clearer pricing and smoother checkouts that remove friction.',
        },
      ],
      outcomes: [
        'More leads and sales without a bigger ad budget',
        'A lower cost per acquisition across every channel',
        'Decisions backed by evidence, not opinions',
        'A site that keeps improving every month',
      ],
      tools: ['Google Analytics 4', 'Hotjar', 'Microsoft Clarity', 'VWO', 'Optimizely', 'Looker Studio'],
      faqs: [
        {
          question: 'How much traffic do we need for A/B testing?',
          answer:
            'For reliable tests, ideally a few thousand visitors a month on the pages being tested. With less, we focus on research-led improvements and user testing instead.',
        },
        {
          question: 'What kind of changes do you test?',
          answer:
            'Headlines, offers, layouts, forms, how pricing is shown, trust signals and checkout steps, always starting with what the research says is holding people back.',
        },
        {
          question: 'Will testing affect our SEO?',
          answer: 'No. We follow Google’s guidelines for testing, so experiments don’t harm your rankings.',
        },
      ],
    },
    {
      slug: 'paid-advertising',
      title: 'Paid Advertising',
      icon: 'megaphone',
      summary: 'Google, Meta and LinkedIn ads managed for leads and sales, not vanity clicks.',
      action: 'Launch your ads',
      seo: {
        title: 'Paid Advertising: Google, Meta & LinkedIn Ads',
        description:
          'PPC and paid social management on Google, Meta and LinkedIn: campaign strategy, ad creative, audience targeting, conversion tracking and weekly optimisation.',
      },
      headline: 'Paid advertising that pays for itself',
      lead: 'We plan, build and manage ad campaigns on Google, Meta and LinkedIn, tracked from the first click to the final sale, so your budget goes where it earns the most.',
      includes: [
        {
          title: 'Account audit',
          text: 'Wasted spend, tracking gaps and missed opportunities in your current campaigns.',
        },
        {
          title: 'Campaign strategy',
          text: 'The right platforms, audiences and budgets for your goals and margins.',
        },
        {
          title: 'Ad creative and copy',
          text: 'Scroll-stopping visuals and copy, with variations ready to test.',
        },
        {
          title: 'Conversion tracking',
          text: 'Pixels, server-side events and CRM data set up, so you see real results.',
        },
        {
          title: 'Landing page alignment',
          text: 'Every ad sent to a page that matches its promise and converts.',
        },
        {
          title: 'Ongoing optimisation',
          text: 'Weekly tuning of bids, budgets, audiences and creative, based on the numbers.',
        },
      ],
      outcomes: [
        'A lower cost per lead and a higher return on ad spend',
        'Clear tracking from ad click to customer',
        'Budget moved quickly to what is working',
        'Leads from day one while SEO builds up',
      ],
      tools: [
        'Google Ads',
        'Meta Ads',
        'LinkedIn Ads',
        'Google Tag Manager',
        'Google Analytics 4',
        'Looker Studio',
      ],
      faqs: [
        {
          question: 'What budget do we need for paid ads?',
          answer:
            'It depends on your market and goals. We recommend a test budget large enough to learn from, then scale what performs. You get a clear recommendation after the audit.',
        },
        {
          question: 'Which advertising platform is best for us?',
          answer:
            'Google Search captures people already looking for what you offer, Meta builds demand with visual ads, and LinkedIn reaches B2B decision makers. Most businesses start with one or two.',
        },
        {
          question: 'Do you create the ad designs too?',
          answer:
            'Yes. Our design team creates the images, videos and copy, so ads look on brand and we can test new creative quickly.',
        },
      ],
    },
    {
      slug: 'lead-generation-funnels',
      title: 'Lead Generation Funnels',
      icon: 'funnel',
      summary: 'Lead magnets, nurture emails and CRM handoff that turn strangers into sales calls.',
      action: 'Build your funnel',
      seo: {
        title: 'Lead Generation Funnel Services',
        description:
          'Lead generation funnels that turn cold traffic into booked calls: offers and lead magnets, opt-in pages, email nurture sequences, lead scoring and CRM handoff.',
      },
      headline: 'Lead generation funnels that fill your calendar',
      lead: 'We design the whole path from first click to sales call: an offer worth signing up for, follow-ups that build trust and a handoff that tells sales who to call first.',
      includes: [
        {
          title: 'Offer and lead magnet',
          text: 'A guide, tool, audit or webinar your ideal customers actually want.',
        },
        {
          title: 'Opt-in pages',
          text: 'Focused pages and forms that capture leads without friction.',
        },
        {
          title: 'Email and SMS nurture',
          text: 'Automated sequences that educate, build trust and invite people to talk.',
        },
        {
          title: 'Lead scoring',
          text: 'Points for actions like opening emails or visiting pricing, so hot leads stand out.',
        },
        {
          title: 'CRM handoff',
          text: 'Qualified leads passed to sales with the full context, ready for the conversation.',
        },
        {
          title: 'Funnel reporting',
          text: 'A dashboard showing leads, conversion at every step and cost per lead.',
        },
      ],
      outcomes: [
        'A steady flow of qualified leads, not just email addresses',
        'Prospects who already trust you when they book',
        'Sales time spent on the people most likely to buy',
        'A predictable system you can scale with ad spend',
      ],
      tools: ['HubSpot', 'ActiveCampaign', 'Klaviyo', 'GoHighLevel', 'Calendly', 'Zapier'],
      faqs: [
        {
          question: 'What makes a good lead magnet?',
          answer:
            'One that solves a small, real problem for your ideal customer and leads naturally to what you sell, such as a checklist, calculator, template or short training.',
        },
        {
          question: 'How is a lead generation funnel different from a landing page?',
          answer:
            'A landing page is one step. A funnel is the whole journey: the offer, the page, the follow-up emails, the scoring and the handoff to sales. We build all of it and measure every step.',
        },
        {
          question: 'Do you write the nurture emails?',
          answer:
            'Yes. We plan and write the sequence in your brand voice, set up the automation and test every path before it goes live.',
        },
      ],
    },
  ],
};
