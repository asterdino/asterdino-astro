/** Websites & Apps: the category page and its six service pages. */
import type { CategoryContent } from './types';

export const websites: CategoryContent = {
  slug: 'websites-and-apps',
  label: 'Websites & Apps',
  icon: 'app-window',
  summary: 'Websites, stores and apps that load fast, are easy to run and turn visitors into customers.',
  action: 'Explore websites and apps',
  tagline: 'Sites, stores and apps',
  seo: {
    title: 'Website & App Development Services',
    description:
      'Custom websites, online stores, web applications and mobile apps, designed and built by one senior team. Fast, accessible and made to convert.',
  },
  headline: 'Websites and apps built to win customers',
  lead: 'From a five-page company site to a custom platform, we design and build digital products that load fast, read clearly and turn visitors into enquiries and sales.',
  offer: {
    title: 'Every kind of website and app, one team',
    description:
      'Pick the build you need. Each one comes with strategy, design, development and launch support.',
  },
  process: {
    title: 'From first call to launch in weeks, not months',
    steps: [
      {
        title: 'Discover and scope',
        text: 'A strategy call and a look at your current site and competitors, then a fixed scope, sitemap and timeline.',
      },
      {
        title: 'Design',
        text: 'Wireframes, then clickable designs for desktop and mobile. You review early and often, so nothing is built blind.',
      },
      {
        title: 'Build and test',
        text: 'Clean, fast code on the right platform, tested on real devices and browsers, with SEO and analytics in place.',
      },
      {
        title: 'Launch and support',
        text: 'We go live, check everything, train your team and fix anything that comes up in the first 30 days.',
      },
    ],
  },
  faqs: [
    {
      question: 'Which platform should my website use?',
      answer:
        'It depends on who updates it and what it needs to do. We build on WordPress, Webflow, Shopify and modern frameworks like Astro and Next.js, and recommend the one that fits your team and budget, not the one we prefer.',
    },
    {
      question: 'How long does a website or app take?',
      answer:
        'A focused business website usually launches in 4–6 weeks. Online stores, web apps and mobile apps take 8–12 weeks or more, depending on features. You get a realistic timeline after the first call.',
    },
    {
      question: 'Will I be able to update the site myself?',
      answer:
        'Yes. We set up an editor that matches how your team works and show you how to use it, so changing text, images, products or posts never needs a developer.',
    },
  ],
  services: [
    {
      slug: 'business-corporate-websites',
      title: 'Business & Corporate Websites',
      icon: 'layout',
      summary: 'Credible, fast company websites that explain what you do and win enquiries.',
      action: 'Launch your website',
      seo: {
        title: 'Business & Corporate Website Design',
        description:
          'Corporate and small-business websites designed around your buyers: clear messaging, fast pages, built-in SEO and an editor your team can use.',
      },
      headline: 'Business websites that make you the obvious choice',
      lead: 'Your website is often the first meeting with a client. We design and build company sites that explain what you do in seconds, earn trust and turn visits into enquiries.',
      includes: [
        {
          title: 'Messaging and sitemap',
          text: 'We shape what each page says and how visitors move through the site before any design starts.',
        },
        {
          title: 'Custom design',
          text: 'A look made for your brand, not a template, designed for desktop and mobile from day one.',
        },
        {
          title: 'Fast, accessible build',
          text: 'Clean code that loads fast, meets accessibility standards and scores well on Core Web Vitals.',
        },
        {
          title: 'Easy content editing',
          text: 'A CMS set up for your team, so pages, news and case studies are simple to update.',
        },
        {
          title: 'SEO foundations',
          text: 'Page titles, structured data, redirects and a sitemap in place before launch, so you start ranking sooner.',
        },
        {
          title: 'Forms and integrations',
          text: 'Enquiry forms, booking tools, CRM and analytics wired in, so every lead lands where it should.',
        },
      ],
      outcomes: [
        'Visitors understand what you do, and why you, within seconds',
        'More enquiries from the traffic you already have',
        'A site your sales team is proud to send to prospects',
        'Updates that take minutes, without waiting on a developer',
      ],
      tools: ['Figma', 'Astro', 'WordPress', 'Webflow', 'Next.js', 'Google Analytics 4'],
      faqs: [
        {
          question: 'How many pages does a business website need?',
          answer:
            'Most companies do well with 5–15 pages: home, services, about, work, contact and a few landing pages. We plan the sitemap with you, so every page has a job and nothing is there as padding.',
        },
        {
          question: 'Do you write the website copy?',
          answer:
            'We shape the messaging and page structure with you, and we can write the copy or polish yours. Either way, the words are planned before the design, so the layout fits what you need to say.',
        },
        {
          question: 'Can you work with our existing brand?',
          answer:
            'Yes. We work from your logo, colours and guidelines. If your brand needs a refresh, our brand team can help before or alongside the website.',
        },
      ],
    },
    {
      slug: 'ecommerce-development',
      title: 'E-commerce Development',
      icon: 'bag',
      summary: 'Shopify and WooCommerce stores with fast product pages and a checkout that converts.',
      action: 'Launch your store',
      seo: {
        title: 'E-commerce Website Development',
        description:
          'Shopify and WooCommerce stores designed to sell: fast product pages, a smooth mobile checkout, and payments, shipping and stock set up right.',
      },
      headline: 'E-commerce development that turns browsers into buyers',
      lead: 'We design and build online stores that look as good as your products and make buying effortless, from the first product page to the last step of checkout.',
      includes: [
        {
          title: 'Store strategy',
          text: 'Catalogue structure, navigation and collections planned around how your customers shop.',
        },
        {
          title: 'Custom storefront',
          text: 'A theme designed for your brand, with product pages that show off what you sell.',
        },
        {
          title: 'Checkout and payments',
          text: 'A short, mobile-friendly checkout with the payment methods your customers expect.',
        },
        {
          title: 'Shipping, tax and stock',
          text: 'Shipping zones, taxes, inventory and order emails set up correctly before launch.',
        },
        {
          title: 'Apps and integrations',
          text: 'Reviews, subscriptions, email marketing, ERP and accounting tools connected to your store.',
        },
        {
          title: 'Product data migration',
          text: 'Products, customers and order history moved from your old platform without losing SEO.',
        },
      ],
      outcomes: [
        'Fewer abandoned carts, especially on mobile',
        'Higher average order value through bundles and smart upsells',
        'Product pages that rank in search and convert the traffic',
        'A store your team can run day to day without a developer',
      ],
      tools: ['Shopify', 'WooCommerce', 'Stripe', 'Klaviyo', 'Google Merchant Center', 'Figma'],
      faqs: [
        {
          question: 'Shopify or WooCommerce: which is right for me?',
          answer:
            'Shopify suits most brands that want a reliable, low-maintenance store. WooCommerce suits businesses already on WordPress or needing deep customisation. We talk through your products, team and plans, then recommend one.',
        },
        {
          question: 'Can you move my existing store to a new platform?',
          answer:
            'Yes. We migrate products, customers, orders and content, and map every old URL to its new one, so you keep your search rankings and links.',
        },
        {
          question: 'Do you set up payments and shipping?',
          answer:
            'Yes. We configure payment gateways, shipping rates and zones, taxes and order notifications, and test real orders end to end before launch.',
        },
      ],
    },
    {
      slug: 'custom-web-applications',
      title: 'Custom Web Applications',
      icon: 'app-window',
      summary: 'Portals, dashboards and SaaS products built around how your business works.',
      action: 'Build your web app',
      seo: {
        title: 'Custom Web Application Development',
        description:
          'Custom web apps, client portals, dashboards and SaaS products built with React, Next.js and Node.js. Secure, scalable and shaped around your workflow.',
      },
      headline: 'Custom web applications built around your business',
      lead: 'When off-the-shelf software doesn’t fit, we build what does: client portals, internal tools, dashboards and SaaS products your team and customers enjoy using.',
      includes: [
        {
          title: 'Discovery and UX',
          text: 'We map your users, workflows and data first, then design flows that remove steps rather than add them.',
        },
        {
          title: 'Interface design',
          text: 'A clean, consistent interface built from a component library, so new screens stay on brand.',
        },
        {
          title: 'Front end and back end',
          text: 'Modern, maintainable code with secure logins, roles and permissions built in.',
        },
        {
          title: 'APIs and integrations',
          text: 'Connections to your CRM, payments, email and existing systems, so data flows on its own.',
        },
        {
          title: 'Testing and security',
          text: 'Automated tests, code reviews and security checks on every release.',
        },
        {
          title: 'Hosting and handover',
          text: 'Cloud hosting, backups and monitoring set up, with documentation your team can follow.',
        },
      ],
      outcomes: [
        'Hours of manual admin replaced by a tool built for the job',
        'Clients who serve themselves through a secure portal',
        'One source of truth instead of scattered spreadsheets',
        'Software you own outright, with no per-seat licence fees',
      ],
      tools: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Supabase', 'Vercel'],
      faqs: [
        {
          question: 'Should we build an MVP first?',
          answer:
            'Usually, yes. We help you find the smallest version that proves the idea, launch it to real users, then grow it based on what they do. It saves money and avoids building features nobody uses.',
        },
        {
          question: 'Who owns the code?',
          answer:
            'You do. The code, designs and accounts are yours, and we hand over documentation so any developer can pick the project up.',
        },
        {
          question: 'Can you take over an existing app?',
          answer:
            'Yes. We start with a code and security review, tell you honestly what is worth keeping, then fix, extend or rebuild in stages.',
        },
      ],
    },
    {
      slug: 'mobile-app-development',
      title: 'Mobile App Development',
      icon: 'smartphone',
      summary: 'iOS and Android apps from one codebase, designed for real thumbs and real users.',
      action: 'Start your app',
      seo: {
        title: 'Mobile App Development for iOS & Android',
        description:
          'iOS and Android apps built with React Native and Flutter: UX design, development, testing and App Store launch. One codebase, with a native feel.',
      },
      headline: 'Mobile app development for iOS and Android',
      lead: 'We design and build iOS and Android apps from a single codebase, so you launch on both stores sooner, with a native feel and one team behind it.',
      includes: [
        {
          title: 'Product planning',
          text: 'We define the core features, user journeys and launch scope, so version one ships on time.',
        },
        {
          title: 'App UX and UI design',
          text: 'Screens designed for one-handed use, platform conventions and accessibility.',
        },
        {
          title: 'Cross-platform build',
          text: 'One React Native or Flutter codebase for iOS and Android, with native modules where needed.',
        },
        {
          title: 'Back end and APIs',
          text: 'Accounts, data, payments and push notifications, connected to your website and systems.',
        },
        {
          title: 'Testing on real devices',
          text: 'Beta builds through TestFlight and Google Play testing, so issues are caught before launch.',
        },
        {
          title: 'Store launch',
          text: 'App Store and Google Play listings, screenshots and review submissions handled for you.',
        },
      ],
      outcomes: [
        'One app on both stores, without paying for two teams',
        'A direct line to customers through push notifications',
        'Smooth, fast screens that earn good store reviews',
        'A roadmap for updates once real users are on board',
      ],
      tools: ['React Native', 'Flutter', 'Expo', 'Firebase', 'TestFlight', 'Figma'],
      faqs: [
        {
          question: 'Native or cross-platform: which do we need?',
          answer:
            'For most business apps, a cross-platform build with React Native or Flutter gives a native feel at a much lower cost. We recommend fully native only when an app leans heavily on device hardware or platform-only features.',
        },
        {
          question: 'Do you handle App Store approval?',
          answer:
            'Yes. We prepare the listings, privacy details and screenshots, submit to Apple and Google, and handle any feedback from their review teams.',
        },
        {
          question: 'What happens after launch?',
          answer:
            'Apps need updates as iOS and Android change. Our support plans cover OS updates, fixes and new features, so the app keeps working and improving.',
        },
      ],
    },
    {
      slug: 'wordpress-webflow-development',
      title: 'WordPress & Webflow',
      icon: 'layers',
      summary: 'Custom WordPress and Webflow sites your marketing team can update with ease.',
      action: 'Get a site you can edit',
      seo: {
        title: 'WordPress & Webflow Development',
        description:
          'Custom WordPress themes and Webflow builds, designed for your brand and easy to edit. Fast, secure, SEO-ready sites without bloated page builders.',
      },
      headline: 'WordPress and Webflow development your team can run',
      lead: 'We build custom WordPress and Webflow websites that look bespoke, load fast and give your marketing team the freedom to publish without breaking anything.',
      includes: [
        {
          title: 'Platform advice',
          text: 'An honest recommendation between WordPress and Webflow, based on your team, content and budget.',
        },
        {
          title: 'Custom theme or build',
          text: 'Designed from scratch for your brand, with no bloated page builders or stock templates.',
        },
        {
          title: 'Flexible page blocks',
          text: 'Reusable sections your team can combine into new pages while the design stays consistent.',
        },
        {
          title: 'CMS collections',
          text: 'Blogs, case studies, team members and resources structured so they stay easy to manage.',
        },
        {
          title: 'Speed and security',
          text: 'Lean code, image optimisation, caching and hardened logins from the start.',
        },
        {
          title: 'Training and handover',
          text: 'A walkthrough session and a short guide, so your team is confident from day one.',
        },
      ],
      outcomes: [
        'New landing pages live in hours, not weeks',
        'A site that stays fast as your content grows',
        'Fewer plugins, fewer updates, fewer things that break',
        'Full ownership of your site and content',
      ],
      tools: ['WordPress', 'Webflow', 'Advanced Custom Fields', 'Gutenberg', 'Cloudflare', 'Figma'],
      faqs: [
        {
          question: 'Should we choose WordPress or Webflow?',
          answer:
            'Webflow is ideal for marketing teams that want visual editing with hosting handled for them. WordPress is better for large content libraries, memberships or complex integrations. We weigh up both with you before we start.',
        },
        {
          question: 'Do you use page builders like Elementor?',
          answer:
            'We prefer custom blocks to heavy page builders, because they keep the site faster and the design consistent. If your team relies on a builder, we can work with it and keep it lean.',
        },
        {
          question: 'Can you fix or improve our current WordPress site?',
          answer:
            'Yes. We can audit your existing site, speed it up, tidy the plugins and refresh the design, or plan a rebuild if that is the better investment.',
        },
      ],
    },
    {
      slug: 'website-redesign-migration',
      title: 'Website Redesign & Migration',
      icon: 'refresh',
      summary: 'A modern redesign or platform move that keeps your rankings and content intact.',
      action: 'Refresh your site',
      seo: {
        title: 'Website Redesign & Migration Services',
        description:
          'Redesign an outdated website or move to a new platform without losing traffic: content audit, new design, URL mapping, redirects and an SEO-safe launch.',
      },
      headline: 'Website redesign and migration without losing traffic',
      lead: 'Outgrown your site, or stuck on the wrong platform? We redesign and rebuild it, move your content across and protect the search rankings you have already earned.',
      includes: [
        {
          title: 'Site and SEO audit',
          text: 'We review your traffic, rankings, content and technical issues to see what to keep and what to fix.',
        },
        {
          title: 'Content inventory',
          text: 'Every page, post and file catalogued, so nothing important gets lost along the way.',
        },
        {
          title: 'Fresh design',
          text: 'A modern look and a clearer structure, built around what your visitors need today.',
        },
        {
          title: 'Platform migration',
          text: 'Content, media, users and products moved to the new platform and checked page by page.',
        },
        {
          title: 'Redirect mapping',
          text: 'Every old URL mapped to its new home, so links and rankings carry over.',
        },
        {
          title: 'Launch monitoring',
          text: 'We watch rankings, traffic and errors after launch, and fix issues before they cost you.',
        },
      ],
      outcomes: [
        'A site that finally matches the business you are today',
        'Search rankings and backlinks carried over intact',
        'A faster platform that is cheaper to run and maintain',
        'A clear plan, so launch day holds no surprises',
      ],
      tools: ['Screaming Frog', 'Google Search Console', 'WordPress', 'Webflow', 'Shopify', 'Astro'],
      faqs: [
        {
          question: 'Will a redesign hurt our Google rankings?',
          answer:
            'Not when it is planned properly. We keep valuable content, redirect every old URL to its new one and monitor Search Console after launch, so rankings hold and often improve.',
        },
        {
          question: 'Can you migrate us from Wix or Squarespace?',
          answer:
            'Yes. We regularly move sites from Wix, Squarespace and older CMS platforms to WordPress, Webflow or a custom build, including content, images and blog posts.',
        },
        {
          question: 'Should we redesign or start from scratch?',
          answer:
            'If your content and structure work but the look and speed don’t, a redesign is enough. If the platform itself holds you back, a rebuild with migration is the better investment. The audit shows which.',
        },
      ],
    },
  ],
};
