/**
 * Shapes of the service content. Each category file (websites.ts, …) fills
 * these in; src/data/services/index.ts adds the URLs and puts them in order.
 */
import type { IconName } from '../../lib/icons';

export interface Faq {
  question: string;
  answer: string;
}

/** The page's <title> (the site name is added after it) and meta description */
export interface Seo {
  title: string;
  description: string;
}

/** A deliverable, or a step of the process */
export interface Point {
  title: string;
  text: string;
}

export interface ServiceContent {
  /** The page's URL segment: /services/<category>/<slug>/. Also names the
   *  card photo: src/assets/services/<slug>.jpg */
  slug: string;
  /** The service's name everywhere: menus, cards, footer, breadcrumbs */
  title: string;
  icon: IconName;
  /** One line for cards and lists */
  summary: string;
  /** The card's button: the client's next step, verb first ("Launch your
   *  store"), never "View service" */
  action: string;
  seo: Seo;
  /** The page's h1, with the service's main search phrase in it */
  headline: string;
  lead: string;
  /** "What's included": six deliverables */
  includes: Point[];
  /** "What changes for your business": four outcomes, shown with checks */
  outcomes: string[];
  /** Tools and platforms, shown as tags */
  tools: string[];
  faqs: Faq[];
}

export interface CategoryContent {
  /** The page's URL segment: /services/<slug>/ */
  slug: string;
  label: string;
  icon: IconName;
  /** One line for cards and lists */
  summary: string;
  /** The card's button ("Explore …") */
  action: string;
  /** A few words under the label in the header menu */
  tagline: string;
  seo: Seo;
  headline: string;
  lead: string;
  /** The header over the category's service cards */
  offer: { title: string; description: string };
  /** How projects in this category run, on the category and service pages */
  process: { title: string; steps: Point[] };
  faqs: Faq[];
  services: ServiceContent[];
}
