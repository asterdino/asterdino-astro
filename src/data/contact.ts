/**
 * The contact page (/contact/): the dark hero with its facts row, then the
 * two ways in, side by side: book a call (cal.com) or send a brief (the
 * project form, whose fields are `contact.form` in home.ts).
 *
 * PLACEHOLDER: the email and WhatsApp number come from site.contact; the
 * call length and languages are drafts to confirm.
 */
import { site } from './site';

export interface HeroFact {
  label: string;
  value: string;
  /** Makes the value a link (mailto:, wa.me …) */
  href?: string;
  /** Open the link in a new tab (an outside service) */
  external?: boolean;
}

/** A place on the globe: [longitude, latitude] in degrees */
export type LonLat = [number, number];

export interface MarketsContent {
  eyebrow: string;
  title: string;
  description: string;
  mapLabel: string;
  home: { name: string; note: string; at: LonLat };
  regions: { name: string; cities: { name: string; at: LonLat }[] }[];
  /** Places the view also reaches, besides the cities */
  frame: LonLat[];
  /** The live clocks over the bottom of the map. `zone` is an IANA time zone; `home`
      marks the studio's clock */
  clocks: { label: string; places: { name: string; zone: string; home?: boolean }[] };
}

export const contactPage = {
  seo: {
    title: 'Contact',
    description:
      'Book a free 30-minute call or send a few lines about your project. Asterdino replies within one business day with a clear scope and a fixed quote.',
  },
  breadcrumb: { label: 'Breadcrumb', home: 'Home', here: 'Contact' },
  hero: {
    eyebrow: 'Contact',
    title: 'Let’s talk',
    lead: 'Book a free 30-minute call, or send a few lines about your project. We reply either way within one business day, and after the call you get a clear scope and a fixed quote.',
    factsLabel: 'How to reach us',
  },
  facts: [
    { label: 'Email', value: site.contact.email, href: site.contact.emailHref },
    { label: 'WhatsApp', value: site.contact.phone, href: site.contact.whatsappHref, external: true },
    { label: 'Reply', value: 'Within one business day' },
    { label: 'Calls', value: '30 min, by video, in English' },
    { label: 'Based', value: 'Dhaka & London, working worldwide' },
  ] satisfies HeroFact[],
  /** The booking calendar (BookingCalendar). {zone} is the visitor's city */
  booking: {
    previous: 'Previous month',
    next: 'Next month',
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    zone: 'Times in your time zone ({zone})',
    loading: 'Finding free times…',
    noTimes: 'No free times this month',
    dayClosed: 'no free times',
    failed: 'Couldn’t load the free times.',
    failedLink: 'Pick one on Cal.com',
    confirm: {
      name: 'Name',
      email: 'Email',
      notes: 'Anything we should know? (optional)',
      submit: 'Confirm booking',
      going: 'Taking you to Cal.com…',
      note: 'You’ll finish on Cal.com with all of this filled in. One click there and it’s in both calendars.',
    },
  },
  /** The section under the hero: the calendar and the form, side by side */
  ways: {
    eyebrow: 'Two ways to start',
    title: 'Book a call or write to us',
    /** Between the two panels */
    or: '— or —',
    call: {
      title: 'Pick a date and time',
      tags: ['30 min', 'Video call', 'Free'],
    },
    brief: {
      /** Names the panel for screen readers; it has no visible title */
      label: 'Tell us about your project',
    },
  },
  /** The last section: the globe, with arcs from the studio to each market */
  markets: {
    eyebrow: 'Where we work',
    title: 'From Dhaka to the world',
    description:
      'Our studio is in Dhaka. Our clients are across America, Europe and the Middle East, and every project runs from here.',
    /** Read out in place of the map */
    mapLabel:
      'Map: arcs from our studio in Dhaka to New York, San Francisco, Toronto, London, Paris, Berlin, Dubai, Riyadh and Doha.',
    home: { name: 'Dhaka', note: 'Our studio', at: [90.41, 23.81] },
    /** The view runs from America to Australia's east and south coasts, so
        Dhaka sits nearer the middle; Australia fades out at the bottom */
    frame: [
      [153, -27],
      [145, -38],
    ],
    /** West to east, like the map */
    clocks: {
      label: 'Local time now',
      places: [
        { name: 'New York', zone: 'America/New_York' },
        { name: 'London', zone: 'Europe/London' },
        { name: 'Dubai', zone: 'Asia/Dubai' },
        { name: 'Dhaka', zone: 'Asia/Dhaka', home: true },
      ],
    },
    /** The same regions as footer.markets in site.ts; `at` is [longitude, latitude] */
    regions: [
      {
        name: 'America',
        cities: [
          { name: 'New York', at: [-74.01, 40.71] },
          { name: 'San Francisco', at: [-122.42, 37.77] },
          { name: 'Toronto', at: [-79.38, 43.65] },
        ],
      },
      {
        name: 'Europe',
        cities: [
          { name: 'London', at: [-0.13, 51.51] },
          { name: 'Paris', at: [2.35, 48.86] },
          { name: 'Berlin', at: [13.4, 52.52] },
        ],
      },
      {
        name: 'Middle East',
        cities: [
          { name: 'Dubai', at: [55.27, 25.2] },
          { name: 'Riyadh', at: [46.68, 24.71] },
          { name: 'Doha', at: [51.53, 25.29] },
        ],
      },
    ],
  } satisfies MarketsContent,
};
