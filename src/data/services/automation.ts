/** AI & Automation: the category page and its four service pages. */
import type { CategoryContent } from './types';

export const automation: CategoryContent = {
  slug: 'ai-and-automation',
  label: 'AI & Automation',
  icon: 'bot',
  summary: 'Practical AI and automation that takes repetitive work off your team every week.',
  action: 'Explore AI and automation',
  tagline: 'Save hours every week',
  seo: {
    title: 'AI Automation & Chatbot Services',
    description:
      'Practical AI for growing businesses: AI strategy, custom chatbots and agents, workflow and CRM automation, and AI-powered tools that save hours every week.',
  },
  headline: 'Practical AI that gives your team its time back',
  lead: 'No hype, just useful AI. We find where your team loses time, then build the assistants, agents and automations that take that work off their plate.',
  offer: {
    title: 'From first idea to working AI',
    description:
      'Start with a plan, or go straight to the build. Every project is measured by the hours and errors it removes.',
  },
  process: {
    title: 'Small, safe steps to real results',
    steps: [
      {
        title: 'Map the work',
        text: 'We look at how your week actually runs and find the repetitive tasks that cost the most time.',
      },
      {
        title: 'Prove it',
        text: 'A focused pilot on one workflow, tested with your real data, so you see the value before scaling.',
      },
      {
        title: 'Build and connect',
        text: 'The assistant or automation is built, connected to your tools and given clear guardrails.',
      },
      {
        title: 'Measure and improve',
        text: 'We track the hours saved and the accuracy, then tune and extend what works.',
      },
    ],
  },
  faqs: [
    {
      question: 'Is AI worth it for a small business?',
      answer:
        'Small teams often gain the most, because every hour counts. We start with one or two tasks where AI clearly pays off, so you see results before investing more.',
    },
    {
      question: 'Is our data safe?',
      answer:
        'We use business-grade AI services that don’t train on your data, keep each tool’s access to what it needs, and can host sensitive workflows privately. We explain where your data goes before anything goes live.',
    },
    {
      question: 'Which tools do you build with?',
      answer:
        'We work with OpenAI, Anthropic’s Claude and Google’s Gemini models, and automation platforms like n8n, Make and Zapier, choosing the stack that fits your systems and budget.',
    },
  ],
  services: [
    {
      slug: 'ai-strategy-consulting',
      title: 'AI Strategy & Consulting',
      icon: 'brain',
      summary: 'A clear, costed plan for where AI fits your business and pays off first.',
      action: 'Map your AI plan',
      seo: {
        title: 'AI Strategy & Consulting Services',
        description:
          'AI consulting for business owners: we map your workflows, find the quick wins and deliver a phased, costed AI roadmap your team can act on with confidence.',
      },
      headline: 'AI strategy and consulting, without the jargon',
      lead: 'You know AI matters, but not where it fits. We map how your business runs, find the tasks AI can safely take on and give you a clear, costed plan to start.',
      includes: [
        {
          title: 'Discovery workshop',
          text: 'A relaxed session with you and your team to understand goals, tools and daily bottlenecks.',
        },
        {
          title: 'Workflow mapping',
          text: 'We document how work moves through your business and where the time goes.',
        },
        {
          title: 'Opportunity scoring',
          text: 'Every AI idea ranked by value, effort and risk, so you start where it counts.',
        },
        {
          title: 'Data and tool review',
          text: 'A look at your systems and data to see what is ready for AI and what needs work first.',
        },
        {
          title: 'Phased roadmap',
          text: 'A step-by-step plan with costs, timelines and the results to expect at each stage.',
        },
        {
          title: 'Team guidance',
          text: 'Practical guidelines and training, so your team uses AI tools safely and well.',
        },
      ],
      outcomes: [
        'Clarity on where AI pays off first, and where it doesn’t',
        'A budget and timeline you can plan around',
        'Quick wins your team can start on within weeks',
        'Confidence that your data and the risks are handled properly',
      ],
      tools: ['ChatGPT', 'Claude', 'Gemini', 'Microsoft Copilot', 'n8n', 'Notion'],
      faqs: [
        {
          question: 'What do we get at the end of a consultation?',
          answer:
            'A written roadmap with your top AI opportunities, the tools and costs for each, a suggested order and the results to expect. It is yours to act on, with us or anyone else.',
        },
        {
          question: 'Do we need technical staff to get started?',
          answer:
            'No. We explain everything in plain language and shape the plan around the team you have. Where something needs technical work, we can build it for you.',
        },
        {
          question: 'How long does an AI strategy project take?',
          answer:
            'Most take two to four weeks, depending on the size of the business and how many teams are involved.',
        },
      ],
    },
    {
      slug: 'ai-agents-chatbots',
      title: 'AI Agents & Chatbots',
      icon: 'bot',
      summary: 'Assistants trained on your business that answer, qualify and book around the clock.',
      action: 'Meet your AI assistant',
      seo: {
        title: 'AI Agents & Chatbot Development',
        description:
          'Custom AI chatbots and agents trained on your business: answer customers 24/7, qualify leads, book calls and handle routine tasks on web, WhatsApp and email.',
      },
      headline: 'AI agents and chatbots that work while you sleep',
      lead: 'We build assistants that know your business inside out. They answer questions, qualify leads, book appointments and hand over to a person when it matters.',
      includes: [
        {
          title: 'Use-case design',
          text: 'We choose the conversations and tasks to automate and define exactly what the assistant should do.',
        },
        {
          title: 'Knowledge training',
          text: 'Your FAQs, documents, prices and policies turned into a knowledge base the assistant answers from.',
        },
        {
          title: 'Website and WhatsApp chat',
          text: 'One assistant on your website, WhatsApp, Messenger or email, giving the same answers everywhere.',
        },
        {
          title: 'Actions and integrations',
          text: 'Bookings, CRM updates, order lookups and support tickets, handled inside the conversation.',
        },
        {
          title: 'Human handover',
          text: 'Clear rules for when the assistant passes a conversation to your team, with the full context.',
        },
        {
          title: 'Guardrails and testing',
          text: 'Tested against real questions and tricky edge cases, so it stays accurate and on brand.',
        },
      ],
      outcomes: [
        'Instant replies at any hour, in your brand’s voice',
        'Fewer repetitive questions reaching your team',
        'More leads qualified and calls booked automatically',
        'Every conversation logged, so you learn what customers ask',
      ],
      tools: ['OpenAI', 'Claude', 'Voiceflow', 'WhatsApp Business', 'n8n', 'HubSpot'],
      faqs: [
        {
          question: 'Will the chatbot make things up?',
          answer:
            'We ground the assistant in your own content and set strict rules on what it may answer. When it isn’t sure, it says so and hands over to your team instead of guessing.',
        },
        {
          question: 'What is the difference between a chatbot and an AI agent?',
          answer:
            'A chatbot answers questions. An agent can also act, such as booking a call, updating your CRM or checking an order. We often start with a chatbot and add actions once it proves itself.',
        },
        {
          question: 'Can it speak other languages?',
          answer:
            'Yes. Modern AI models handle most major languages well, so one assistant can serve customers in several languages from the same knowledge base.',
        },
      ],
    },
    {
      slug: 'workflow-crm-automation',
      title: 'Workflow & CRM Automation',
      icon: 'workflow',
      summary: 'Your tools connected, so leads, data and follow-ups move on their own.',
      action: 'Automate the busywork',
      seo: {
        title: 'Workflow & CRM Automation Services',
        description:
          'Connect your CRM, forms, inbox and apps with n8n, Make or Zapier. Automate lead follow-up, data entry and reporting so nothing falls through the cracks.',
      },
      headline: 'Workflow and CRM automation that ends the copy-paste',
      lead: 'We connect the tools you already use and automate the busywork between them, so leads get followed up, records stay accurate and your team focuses on real work.',
      includes: [
        {
          title: 'Process audit',
          text: 'We map the manual steps in your sales, operations and admin to find what to automate.',
        },
        {
          title: 'CRM setup and clean-up',
          text: 'Pipelines, fields and stages that match how you sell, with duplicates and stale data cleared out.',
        },
        {
          title: 'Lead routing and follow-up',
          text: 'New enquiries scored, assigned and followed up within minutes, automatically.',
        },
        {
          title: 'App integrations',
          text: 'Forms, email, calendars, payments and spreadsheets connected, so data moves on its own.',
        },
        {
          title: 'AI-assisted steps',
          text: 'AI reads emails and documents, summarises calls and drafts replies inside your workflows.',
        },
        {
          title: 'Monitoring and alerts',
          text: 'Error alerts and logs, so you know an automation is working, or why it isn’t.',
        },
      ],
      outcomes: [
        'No lead left waiting in an inbox',
        'Hours of data entry removed every week',
        'A CRM your team trusts and actually uses',
        'Reports that build themselves',
      ],
      tools: ['n8n', 'Make', 'Zapier', 'HubSpot', 'Pipedrive', 'Airtable'],
      faqs: [
        {
          question: 'n8n, Make or Zapier: which do you use?',
          answer:
            'All three. Zapier is quick for simple links, Make suits visual multi-step flows, and n8n is ideal for complex or self-hosted automations. We choose based on your volume, budget and data needs.',
        },
        {
          question: 'Which CRMs do you work with?',
          answer:
            'Mostly HubSpot, Pipedrive, Salesforce, Zoho and GoHighLevel, plus Airtable or Notion for lighter setups. If your CRM has an API, we can usually connect it.',
        },
        {
          question: 'What happens if an automation breaks?',
          answer:
            'Every automation we build has error alerts and logs. With a support plan, we watch them for you and fix issues before your team notices.',
        },
      ],
    },
    {
      slug: 'ai-business-solutions',
      title: 'AI-Powered Business Solutions',
      icon: 'sparkles',
      summary: 'Custom AI tools for documents, data and search, built into how you already work.',
      action: 'Put AI to work',
      seo: {
        title: 'Custom AI Solutions for Business',
        description:
          'Custom AI tools built for your business: document processing, smart search, AI reporting and AI features inside your website or app, connected to your data.',
      },
      headline: 'AI-powered business solutions, built for how you work',
      lead: 'When a ready-made tool won’t do, we build one: custom AI that reads your documents, searches your knowledge, spots trends in your data or powers features in your product.',
      includes: [
        {
          title: 'Document processing',
          text: 'Invoices, forms and contracts read, checked and entered into your systems automatically.',
        },
        {
          title: 'Knowledge search',
          text: 'An internal assistant that finds answers across your documents, wikis and drives in seconds.',
        },
        {
          title: 'AI reporting',
          text: 'Sales, marketing and operations data turned into plain-English summaries and alerts.',
        },
        {
          title: 'AI in your product',
          text: 'Smart search, recommendations or writing tools built into your website or app.',
        },
        {
          title: 'Data pipelines',
          text: 'Secure connections that keep the AI working from fresh, accurate data.',
        },
        {
          title: 'Evaluation and cost control',
          text: 'Accuracy testing and usage limits, so results stay reliable and running costs predictable.',
        },
      ],
      outcomes: [
        'Work that took hours done in minutes',
        'Fewer errors from manual handling',
        'Decisions based on data, not hunches',
        'A product feature your competitors don’t have',
      ],
      tools: ['OpenAI', 'Claude', 'Gemini', 'LangChain', 'Pinecone', 'Supabase'],
      faqs: [
        {
          question: 'How is this different from using ChatGPT?',
          answer:
            'ChatGPT is a general tool. A custom solution is connected to your data and systems, follows your rules and does one job reliably, without your team copying information in and out.',
        },
        {
          question: 'How much does a custom AI tool cost to run?',
          answer:
            'Running costs depend on usage, and for most business tools they are modest. We estimate them up front, choose efficient models and add limits, so there are no surprises.',
        },
        {
          question: 'Can it work with our existing software?',
          answer:
            'Yes. We connect through APIs, databases or file exports, so the AI fits into the tools your team already uses.',
        },
      ],
    },
  ],
};
