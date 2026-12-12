/**
 * /about/: the page's text. The sections in src/components/about are purely
 * presentational and read everything from here.
 *
 * In any text below, **words** are emphasised: a marker band in the hero's
 * statement, the strong colour in paragraphs.
 *
 * DRAFT: the statement, brand story, founder bio, about text and photo
 * captions and the founder quote are first drafts for the founder to rewrite. The gallery
 * photos are stand-ins: see src/assets/about/README.md.
 */
import { faq } from './home';

export const aboutContent = {
  seo: {
    title: 'About Us',
    description:
      'Asterdino is a founder-led studio for websites, brands, AI automation and growth marketing, working from Dhaka with clients worldwide.',
  },

  /* Black hero: the studio's mark, then the statement (the page's h1),
     which writes itself in on load, over a field of sparkles */
  hero: {
    statement:
      'We’re a studio that **builds websites**, **shapes brands** and **automates the busywork** for founders and growing businesses around the world.',
  },

  /* Black, right under the hero: the studio's story beside its record. The
     brand story card (and its dialog) sits in the founder section */
  story: {
    eyebrow: 'Our story',
    card: {
      label: 'Brand story',
      /** Cycle through the card's art, one at a time */
      words: ['Websites.', 'Brands.', 'Automation.', 'Growth.', 'Support.'],
      title: 'Built to last, not to launch.',
      teaser:
        'Asterdino grew out of **eight years** of building for the web, and one thing that kept coming up: good businesses held back by sites, brands and tools that **didn’t work together**.',
      open: 'Read the brand story',
    },
    /* The dialog the card opens */
    dialog: {
      eyebrow: 'The Asterdino story',
      title: 'Built to last, not to launch.',
      close: 'Close the brand story',
      replay: 'Replay',
      /** Round the studio's mark, clockwise from the top */
      orbit: ['Design', 'Build', 'Automate', 'Grow'],
      chapters: [
        {
          title: 'Where it started',
          paragraphs: [
            'Asterdino began as one designer and developer taking on client work. Eight years, **75+ projects** and **250+ five-star reviews** later, the work had outgrown one pair of hands, so it became a studio.',
          ],
        },
        {
          title: 'What we kept seeing',
          paragraphs: [
            'A beautiful site with nobody answering its inbox. A brand with no website to live on. An automation that saved an hour and broke on Monday. Every piece worked on its own; together they didn’t.',
          ],
          quote: 'A business grows fastest when every piece pulls the same way.',
        },
        {
          title: 'How we work now',
          paragraphs: [
            'So we put it all under one roof: **websites and apps**, **brand and creative**, **AI and automation**, **growth marketing**, and **care after launch**. One team, one plan, and someone who still picks up when you call.',
          ],
          lines: ['Websites. Brands. Automation.', 'Marketing. Care. One team.'],
        },
      ],
      signoff: 'Build what lasts.',
    },
    /* The section itself (black): the statement in large type, fading from
       light accent to white, two paragraphs under a hairline, and the
       record card beside them */
    statement:
      'We build websites, brands and automations that work together, so a good business is never held back by the pieces meant to help it grow.',
    paragraphs: [
      'Asterdino began as one designer taking on client work. Eight years and 75+ projects later, the work had outgrown one pair of hands, so it became a studio.',
      'We kept seeing the same thing: a beautiful site nobody answered, a brand with nowhere to live, an automation that broke on Monday. So we put it all under one roof, with someone who still picks up when you call.',
    ],
    /** The record card's numbers */
    record: [
      { value: '2018', label: 'The year we started building for the web' },
      { value: '75+', label: 'Projects delivered for clients worldwide' },
      { value: '250+', label: 'Five-star reviews on Fiverr' },
    ],
    cta: { label: 'Work with us', href: '/contact/' },
  },

  /* Soft grey, under the story: the founder's tall portrait beside the
     studio's own story */
  founder: {
    eyebrow: 'Who we are',
    title: 'Founder-led, from the first call.',
    person: {
      name: faq.contact.name,
      role: faq.contact.role,
      bio: [
        'Founded Asterdino after **eight years** of designing and building websites for clients around the world, with **250+ five-star reviews** along the way.',
        'Shahriar still leads the first call on every project, so the person who scopes your work is the person who answers for it.',
      ],
    },
    more: 'Read more',
    less: 'Show less',
    /** The quote card beside the photo. DRAFT: the founder's own words go here */
    quote: {
      eyebrow: 'From the founder',
      text: 'Good businesses kept getting let down by work that only **looked finished**. So I built a studio that **answers for what it ships**.',
    },
  },

  /* White: a giant title the photos rise up over */
  gallery: {
    title: 'Behind the scenes',
    label: 'Photos from the studio',
    open: 'Open photo',
    dialog: { close: 'Close photo', previous: 'Previous photo', next: 'Next photo' },
    /**
     * Five columns, left to right. `photo` is the file name in
     * src/assets/about; `shape` its crop: portrait 3:4, landscape 4:3,
     * square 1:1. The middle column rises first, the outer ones last.
     */
    columns: [
      [
        { photo: 'gallery-01', caption: 'A storefront, on the big screen', shape: 'landscape' },
        { photo: 'gallery-02', caption: 'Booking app, first tap-through', shape: 'portrait' },
        { photo: 'gallery-03', caption: 'A brand system, laid out', shape: 'square' },
      ],
      [
        { photo: 'gallery-04', caption: 'Kick-off call with a new client', shape: 'portrait' },
        { photo: 'gallery-05', caption: 'An AI tool, mid-build', shape: 'square' },
        { photo: 'gallery-06', caption: 'Wellness app on the phone', shape: 'portrait' },
        { photo: 'gallery-07', caption: 'Campaign pages, launch week', shape: 'landscape' },
      ],
      [
        { photo: 'gallery-08', caption: 'Sketching the first screens', shape: 'portrait' },
        { photo: 'gallery-09', caption: 'Screens in progress', shape: 'landscape' },
        { photo: 'gallery-10', caption: 'Logistics app, dark mode', shape: 'square' },
        { photo: 'gallery-11', caption: 'A clinic dashboard', shape: 'portrait' },
      ],
      [
        { photo: 'gallery-12', caption: 'Product site, final pass', shape: 'square' },
        { photo: 'gallery-13', caption: 'Wallet app, numbers checked', shape: 'portrait' },
        { photo: 'gallery-14', caption: 'Launch day', shape: 'landscape' },
      ],
      [
        { photo: 'gallery-15', caption: 'Product pages for a fashion store', shape: 'portrait' },
        { photo: 'gallery-16', caption: 'An automation dashboard', shape: 'landscape' },
        { photo: 'gallery-17', caption: 'An HR app, tile by tile', shape: 'square' },
      ],
    ],
  },
};

export type GalleryShape = 'portrait' | 'landscape' | 'square';
