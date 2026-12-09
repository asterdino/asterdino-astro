/** Brand & Creative: the category page and its four service pages. */
import type { CategoryContent } from './types';

export const brand: CategoryContent = {
  slug: 'brand-and-creative',
  label: 'Brand & Creative',
  icon: 'pen',
  summary: 'Brand strategy, identity and visuals that make you instantly recognisable.',
  action: 'Explore brand and creative',
  tagline: 'Look unmistakable',
  seo: {
    title: 'Branding & Visual Identity Services',
    description:
      'Brand strategy, logo design, visual identity, brand guidelines and motion design for growing businesses that want to look as good as their work.',
  },
  headline: 'Brands people remember and choose',
  lead: 'We help businesses find what makes them different and turn it into a brand that looks, sounds and moves the same way everywhere.',
  offer: {
    title: 'From positioning to pixels',
    description:
      'Start with strategy, refresh your identity or add motion. Each piece builds on the one before it.',
  },
  process: {
    title: 'A brand built on substance, not taste',
    steps: [
      {
        title: 'Research',
        text: 'Interviews, a competitor review and customer insight, so the brand is grounded in facts.',
      },
      {
        title: 'Strategy',
        text: 'Positioning, personality and messaging agreed before any design starts.',
      },
      {
        title: 'Design',
        text: 'Two or three creative routes, refined with your feedback into one strong identity.',
      },
      {
        title: 'Roll-out',
        text: 'Guidelines, templates and files your team and partners can use straight away.',
      },
    ],
  },
  faqs: [
    {
      question: 'Do we need a full rebrand or just a refresh?',
      answer:
        'If people already know and trust your brand, a refresh that modernises it is often enough. If your business has changed or the brand holds you back, a full rebrand is worth it. We help you decide honestly.',
    },
    {
      question: 'How long does a branding project take?',
      answer:
        'A logo and visual identity usually takes 4–6 weeks. With strategy and full guidelines, plan for 6–10 weeks.',
    },
    {
      question: 'Will we own the logo and files?',
      answer:
        'Yes. Once the project is paid, you own the full rights to the final logo and identity, and you receive every file in print and digital formats.',
    },
  ],
  services: [
    {
      slug: 'brand-strategy-positioning',
      title: 'Brand Strategy & Positioning',
      icon: 'target',
      summary: 'Positioning, messaging and personality that set you apart from day one.',
      action: 'Sharpen your position',
      seo: {
        title: 'Brand Strategy & Positioning Services',
        description:
          'Brand strategy and positioning for growing companies: audience research, competitor analysis, value proposition, messaging and brand personality.',
      },
      headline: 'Brand strategy and positioning that sets you apart',
      lead: 'Before a logo or a website, you need to know what you stand for. We define who you serve, why you’re different and how to say it, so every decision gets easier.',
      includes: [
        {
          title: 'Audience research',
          text: 'Interviews and data to understand what your best customers need and how they decide.',
        },
        {
          title: 'Competitor review',
          text: 'A clear view of how rivals position themselves, and where the gaps are.',
        },
        {
          title: 'Positioning',
          text: 'A sharp statement of who you serve, what you offer and why you’re the better choice.',
        },
        {
          title: 'Messaging framework',
          text: 'Your value proposition, key messages and proof points, ready for sales and marketing.',
        },
        {
          title: 'Personality and voice',
          text: 'How your brand sounds, with do’s and don’ts your whole team can follow.',
        },
        {
          title: 'Naming and taglines',
          text: 'Names for new products or the company itself, checked for availability and fit.',
        },
      ],
      outcomes: [
        'A clear answer to “why you?” that everyone can repeat',
        'Marketing that sounds like one company, not five',
        'Easier decisions on design, content and offers',
        'Stronger pricing, because you stop competing on cost',
      ],
      tools: ['Miro', 'FigJam', 'Notion', 'Typeform', 'Google Trends', 'Semrush'],
      faqs: [
        {
          question: 'Why invest in brand strategy before design?',
          answer:
            'Design without strategy is guesswork. Strategy gives the designer a brief based on your customers and market, so the identity works harder and you avoid redoing it a year later.',
        },
        {
          question: 'Who from our team needs to be involved?',
          answer:
            'Usually the founder or leadership, plus someone from sales or customer service who hears what clients say. We keep the workshops short and focused.',
        },
        {
          question: 'Can you help with a new company name?',
          answer:
            'Yes. We generate and test name options, run basic domain and trademark checks, and recommend a legal check before you commit.',
        },
      ],
    },
    {
      slug: 'logo-visual-identity',
      title: 'Logo & Visual Identity',
      icon: 'pen',
      summary: 'Logos, type and colour systems that make you instantly recognisable.',
      action: 'Shape your identity',
      seo: {
        title: 'Logo Design & Visual Identity',
        description:
          'Custom logo design and visual identity systems: a logo suite, colour palette, typography, icons and imagery that make your brand instantly recognisable.',
      },
      headline: 'Logo and visual identity design that sticks',
      lead: 'A logo is only the start. We design complete visual identities, with colour, type, icons and imagery that work together on your website, socials, packaging and signage.',
      includes: [
        {
          title: 'Creative routes',
          text: 'Two or three distinct concepts, each explained against your strategy, not just shown.',
        },
        {
          title: 'Logo suite',
          text: 'A primary logo, stacked and compact versions, and a mark for small spaces like app icons.',
        },
        {
          title: 'Colour and typography',
          text: 'A palette and type system that are accessible on screen and reliable in print.',
        },
        {
          title: 'Graphic elements',
          text: 'Patterns, icons and shapes that make your brand recognisable even without the logo.',
        },
        {
          title: 'Brand applications',
          text: 'Business cards, social templates and presentation designs, ready to use.',
        },
        {
          title: 'Final file kit',
          text: 'Every file in vector and web formats, organised and named so anyone can find it.',
        },
      ],
      outcomes: [
        'A look that is unmistakably yours',
        'Instant recognition across every channel',
        'A brand that looks established and trustworthy',
        'Files that work everywhere, from favicon to billboard',
      ],
      tools: ['Adobe Illustrator', 'Figma', 'Adobe Photoshop', 'After Effects', 'Google Fonts', 'Canva'],
      faqs: [
        {
          question: 'How many logo concepts will we see?',
          answer:
            'Usually two or three strong routes, each tied back to your strategy. We then refine the one you choose over a few rounds until it’s right.',
        },
        {
          question: 'Can you redesign our existing logo?',
          answer:
            'Yes. We can evolve your current logo to keep the recognition you have built, or start fresh if the old one no longer fits.',
        },
        {
          question: 'What file formats will we receive?',
          answer:
            'SVG, EPS and PDF for print and scaling, plus PNG and JPG for everyday use, each in full colour, black and white.',
        },
      ],
    },
    {
      slug: 'brand-guidelines',
      title: 'Brand Guidelines',
      icon: 'book',
      summary: 'Clear rules and ready-made assets so every touchpoint stays on brand.',
      action: 'Get your brand book',
      seo: {
        title: 'Brand Guidelines & Style Guide Design',
        description:
          'Brand guidelines that keep every team and agency on brand: logo use, colour, typography, voice, imagery and ready-made templates, as a PDF or a website.',
      },
      headline: 'Brand guidelines your whole team will follow',
      lead: 'Consistency builds trust. We turn your brand into a clear, practical guide with rules and ready-made templates, so anyone can create on-brand work without asking.',
      includes: [
        {
          title: 'Logo rules',
          text: 'Clear space, minimum sizes, colour versions and the common mistakes to avoid.',
        },
        {
          title: 'Colour and type system',
          text: 'Exact values for print and screen, with pairings and accessibility notes.',
        },
        {
          title: 'Voice and tone',
          text: 'How your brand writes, with examples for web, social, email and sales.',
        },
        {
          title: 'Imagery and icons',
          text: 'Photography direction, illustration style and icon rules.',
        },
        {
          title: 'Templates',
          text: 'Social posts, presentations, documents and email signatures, ready to use.',
        },
        {
          title: 'Online brand hub',
          text: 'Your guidelines as a PDF or a simple web page your team and partners can always find.',
        },
      ],
      outcomes: [
        'Every channel looks and sounds like one company',
        'Faster work from your team, agencies and freelancers',
        'Fewer rounds of design feedback',
        'A brand that stays strong as your company grows',
      ],
      tools: ['Figma', 'Adobe InDesign', 'Canva', 'Notion', 'Frontify', 'Google Slides'],
      faqs: [
        {
          question: 'Can you create guidelines for a brand you didn’t design?',
          answer:
            'Yes. We document your existing identity, fill any gaps such as missing colour values or rules, and package it all into one clear guide.',
        },
        {
          question: 'PDF or online guidelines?',
          answer:
            'A PDF is easy to share; an online guide is easier to keep updated and search. Many clients choose both, and we can build the online version in Notion, Figma or on your website.',
        },
        {
          question: 'Do brand guidelines include templates?',
          answer:
            'Yes. Templates are what make guidelines get used. We design the ones your team needs most, from social posts to proposals.',
        },
      ],
    },
    {
      slug: 'motion-illustration',
      title: 'Motion & Illustration',
      icon: 'film',
      summary: 'Animations and custom illustrations that bring your brand to life.',
      action: 'Bring your brand to life',
      seo: {
        title: 'Motion Design & Illustration Services',
        description:
          'Custom illustration, animated logos, explainer videos, website animation and social motion graphics that bring your brand to life and explain ideas fast.',
      },
      headline: 'Motion design and illustration that bring your brand to life',
      lead: 'Movement and drawing grab attention and explain ideas faster than words. We create custom illustrations and animations that feel like your brand, not stock.',
      includes: [
        {
          title: 'Illustration style',
          text: 'A custom style that fits your identity, used consistently across web and print.',
        },
        {
          title: 'Spot and hero illustrations',
          text: 'Artwork for your website, product, presentations and campaigns.',
        },
        {
          title: 'Logo animation',
          text: 'An animated version of your logo for videos, intros and social media.',
        },
        {
          title: 'Explainer videos',
          text: 'Short animated videos that explain your product or service in under two minutes.',
        },
        {
          title: 'Website animation',
          text: 'Lightweight Lottie, Rive and CSS animation that adds life without slowing pages down.',
        },
        {
          title: 'Social motion kit',
          text: 'Animated templates your team can reuse for posts, stories and ads.',
        },
      ],
      outcomes: [
        'Complex ideas explained in seconds',
        'More attention and engagement on social and in ads',
        'A distinctive look that stock images can’t copy',
        'Animation that stays light and fast on the web',
      ],
      tools: ['After Effects', 'Lottie', 'Rive', 'Adobe Illustrator', 'Procreate', 'Figma'],
      faqs: [
        {
          question: 'Will animation slow down our website?',
          answer:
            'Not the way we build it. We use lightweight Lottie, Rive or CSS animation, load it only when needed and respect visitors who prefer reduced motion.',
        },
        {
          question: 'How long is a typical explainer video?',
          answer:
            'Sixty to ninety seconds is the sweet spot for most products. We script it with you first, so every second earns its place.',
        },
        {
          question: 'Can you match our existing brand style?',
          answer:
            'Yes. We build the illustration and motion style from your identity, so new work sits naturally beside what you already have.',
        },
      ],
    },
  ],
};
