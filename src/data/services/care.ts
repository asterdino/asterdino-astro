/** Care & Support: the category page and its four service pages. */
import type { CategoryContent } from './types';

export const care: CategoryContent = {
  slug: 'care-and-support',
  label: 'Care & Support',
  icon: 'shield',
  summary: 'Maintenance, upgrades and dedicated developers, long after launch.',
  action: 'Explore care and support',
  tagline: 'Secure, fast, improving',
  seo: {
    title: 'Website Maintenance & Support Plans',
    description:
      'Ongoing care and support: website security and updates, AI and automation support, feature sprints and dedicated developer retainers from one senior team.',
  },
  headline: 'Care and support long after launch',
  lead: 'Launch is the start, not the finish line. We keep your website, apps and automations secure, up to date and improving, with a team that already knows your business.',
  offer: {
    title: 'Pick the level of support you need',
    description: 'From peace-of-mind care to a developer on your team, support grows with you.',
  },
  process: {
    title: 'Support that runs like clockwork',
    steps: [
      {
        title: 'Onboard',
        text: 'We audit your site, apps and automations, fix anything urgent and set up monitoring.',
      },
      {
        title: 'Protect',
        text: 'Updates, backups and security checks run on a schedule you never have to think about.',
      },
      {
        title: 'Respond',
        text: 'Requests go to one channel and reach a team that already knows your setup.',
      },
      {
        title: 'Improve',
        text: 'A monthly check-in to review performance and plan the next improvements.',
      },
    ],
  },
  faqs: [
    {
      question: 'Do you support sites and apps you didn’t build?',
      answer:
        'Yes. We start with an onboarding audit to understand the code, hosting and plugins, fix anything urgent, then look after it like our own.',
    },
    {
      question: 'How fast do you respond to issues?',
      answer:
        'Response times depend on your plan and how urgent the issue is. Critical problems, such as a site being down, always go to the front of the queue.',
    },
    {
      question: 'Can we change our plan later?',
      answer:
        'Yes. As your needs change, you can move up or down a level, and everything we have set up for you stays yours.',
    },
  ],
  services: [
    {
      slug: 'web-care-security',
      title: 'Web Care & Security',
      icon: 'shield',
      summary: 'Updates, backups, monitoring and security that keep your site safe and fast.',
      action: 'Keep your site safe',
      seo: {
        title: 'Website Maintenance & Security Plans',
        description:
          'Website care plans covering updates, daily backups, uptime monitoring, malware protection, speed checks and small fixes, so your site stays secure and fast.',
      },
      headline: 'Website care and security, handled',
      lead: 'Outdated plugins, expired certificates and slow pages cost you leads. We keep your website updated, backed up, monitored and secure, so you never have to think about it.',
      includes: [
        {
          title: 'Core and plugin updates',
          text: 'Software kept up to date and tested, so an update never breaks your site.',
        },
        {
          title: 'Daily backups',
          text: 'Automatic off-site backups, with quick restores when you need them.',
        },
        {
          title: 'Uptime monitoring',
          text: 'Round-the-clock checks, with an instant alert if your site goes down.',
        },
        {
          title: 'Security hardening',
          text: 'Firewalls, malware scans, SSL and login protection against common attacks.',
        },
        {
          title: 'Speed checks',
          text: 'Regular Core Web Vitals reviews and fixes, so pages stay fast.',
        },
        {
          title: 'Small fixes included',
          text: 'Content changes and minor fixes each month, without a new quote.',
        },
      ],
      outcomes: [
        'A site that stays online, fast and secure',
        'Problems caught before your customers notice',
        'Quick recovery if anything goes wrong',
        'Less time on your website, more on your business',
      ],
      tools: [
        'Cloudflare',
        'Wordfence',
        'UptimeRobot',
        'ManageWP',
        'Google Search Console',
        'PageSpeed Insights',
      ],
      faqs: [
        {
          question: 'What does a website care plan include?',
          answer:
            'Updates, backups, uptime and security monitoring, performance checks and a set amount of time each month for small changes and fixes. Larger work can be added when you need it.',
        },
        {
          question: 'Which platforms do you maintain?',
          answer: 'WordPress, Webflow, Shopify and custom-built sites, including ones built by other teams.',
        },
        {
          question: 'What happens if our site gets hacked?',
          answer:
            'We restore a clean backup, remove the cause, close the gap and help you check what was affected. On a care plan, prevention and clean-up are part of the service.',
        },
      ],
    },
    {
      slug: 'ai-automation-support',
      title: 'AI & Automation Support',
      icon: 'gauge',
      summary: 'Monitoring, tuning and fixes that keep your AI assistants and automations reliable.',
      action: 'Keep your AI sharp',
      seo: {
        title: 'AI & Automation Support Services',
        description:
          'Ongoing support for AI chatbots, agents and workflow automations: monitoring, error fixes, prompt and knowledge updates, cost control and steady improvements.',
      },
      headline: 'AI and automation support that keeps everything running',
      lead: 'Automations break when apps change, and assistants drift as your business moves on. We monitor, fix and improve your AI and workflows, so they stay accurate and dependable.',
      includes: [
        {
          title: 'Workflow monitoring',
          text: 'Error alerts and run logs checked daily, so failures are caught and fixed fast.',
        },
        {
          title: 'Fixes and updates',
          text: 'Broken connections repaired when apps change their APIs or settings.',
        },
        {
          title: 'Knowledge updates',
          text: 'New products, prices and policies added, so your assistant’s answers stay current.',
        },
        {
          title: 'Conversation reviews',
          text: 'We read through chats to spot wrong answers, gaps and new questions to handle.',
        },
        {
          title: 'Cost control',
          text: 'AI usage and automation runs tracked, with tweaks that keep running costs down.',
        },
        {
          title: 'Monthly improvements',
          text: 'Small upgrades and new automations, planned with you each month.',
        },
      ],
      outcomes: [
        'Automations you can rely on, day after day',
        'An assistant that gets sharper over time, not staler',
        'Predictable AI and software costs',
        'One team to call when something needs to change',
      ],
      tools: ['n8n', 'Make', 'Zapier', 'OpenAI', 'Claude', 'Langfuse'],
      faqs: [
        {
          question: 'Can you support automations someone else built?',
          answer:
            'Yes. We review and document what is there, fix anything fragile, then take over the monitoring and updates.',
        },
        {
          question: 'Why do automations need ongoing support?',
          answer:
            'The apps they connect change their settings, limits and APIs over time, and your processes change too. Regular checks stop small changes from silently breaking important work.',
        },
        {
          question: 'How do you keep AI answers accurate?',
          answer:
            'We review real conversations, update the knowledge base when your business changes and test against a set of known questions after every change.',
        },
      ],
    },
    {
      slug: 'feature-sprints-upgrades',
      title: 'Feature Sprints & Upgrades',
      icon: 'zap',
      summary: 'Focused sprints to add features, upgrade platforms and improve what you have.',
      action: 'Ship a new feature',
      seo: {
        title: 'Feature Sprints & Website Upgrades',
        description:
          'Add new features, upgrade your stack or improve your website and app in focused, fixed-scope sprints, with clear deliverables and quick turnaround.',
      },
      headline: 'Feature sprints and upgrades, delivered fast',
      lead: 'Got a list of improvements that never gets done? We work through it in focused, fixed-scope sprints, adding features, upgrading platforms and polishing what you already have.',
      includes: [
        {
          title: 'Backlog review',
          text: 'We sort your wish list by value and effort and agree what each sprint delivers.',
        },
        {
          title: 'New features',
          text: 'New pages, tools, integrations or app screens, designed and built to match.',
        },
        {
          title: 'Platform upgrades',
          text: 'Framework, PHP, theme and plugin upgrades done safely, with testing.',
        },
        {
          title: 'Performance work',
          text: 'Speed, accessibility and Core Web Vitals improvements you can measure.',
        },
        {
          title: 'Design refreshes',
          text: 'Updated sections and components that keep your site looking current.',
        },
        {
          title: 'Release and QA',
          text: 'Every change tested on a staging site and released without downtime.',
        },
      ],
      outcomes: [
        'The improvements you’ve been waiting for, actually shipped',
        'A fixed scope and price for each sprint',
        'A modern stack that is easier and cheaper to maintain',
        'Steady progress without hiring in-house',
      ],
      tools: ['GitHub', 'Linear', 'Trello', 'Figma', 'Vercel', 'Slack'],
      faqs: [
        {
          question: 'How long is a sprint?',
          answer:
            'Usually one to two weeks, with an agreed list of deliverables and a fixed price, so you know exactly what you will get and when.',
        },
        {
          question: 'Can you work on a site or app built by another team?',
          answer:
            'Yes. We start with a short code review to understand the setup, then plan the sprint around what is safe and sensible to change.',
        },
        {
          question: 'Sprints or a retainer: which is better?',
          answer:
            'Sprints suit a defined list of improvements. If you have a steady stream of work, a dedicated retainer is usually better value.',
        },
      ],
    },
    {
      slug: 'dedicated-dev-retainers',
      title: 'Dedicated Dev Retainers',
      icon: 'code',
      summary: 'A senior developer or small team on your projects every month, at a fixed cost.',
      action: 'Get your own dev team',
      seo: {
        title: 'Dedicated Developer Retainers',
        description:
          'A dedicated senior developer or small team on a monthly retainer: design, development and AI work for your website, apps and automations at a fixed cost.',
      },
      headline: 'Dedicated developers on retainer, without the hiring',
      lead: 'Get a senior developer, or a small design and development team, working on your products every month at a fixed cost, without recruiting, onboarding or overheads.',
      includes: [
        {
          title: 'Reserved monthly hours',
          text: 'A set number of hours or days each month, kept for your work.',
        },
        {
          title: 'A senior team',
          text: 'Experienced developers and designers who already know your products and goals.',
        },
        {
          title: 'Shared roadmap',
          text: 'A prioritised backlog we plan together and review every month.',
        },
        {
          title: 'Your tools, your rhythm',
          text: 'We work in your Slack, Jira, Linear or Trello, and join stand-ups if you like.',
        },
        {
          title: 'Design and AI on call',
          text: 'Design, AI and automation skills from the wider team, whenever you need them.',
        },
        {
          title: 'Clear reporting',
          text: 'Time and progress reports, so you always see where the hours went.',
        },
      ],
      outcomes: [
        'A dependable team without full-time salaries',
        'Work starts right away, with no recruitment delays',
        'Hours that scale up or down as your needs change',
        'Knowledge that stays with one team, not a string of freelancers',
      ],
      tools: ['Slack', 'Jira', 'Linear', 'GitHub', 'Figma', 'Notion'],
      faqs: [
        {
          question: 'How is a retainer different from hiring?',
          answer:
            'You get senior design, development and AI skills for less than a full-time salary, with no recruitment, benefits or management overhead, and you can scale up or down.',
        },
        {
          question: 'What if we don’t use all our hours?',
          answer:
            'We plan each month with you, so the hours go where they matter most. We also review the size of your retainer regularly, so you never pay for more than you need.',
        },
        {
          question: 'Can one retainer cover several projects?',
          answer:
            'Yes. One retainer can cover your website, app and automations. We agree priorities each month, so the most important work goes first.',
        },
      ],
    },
  ],
};
