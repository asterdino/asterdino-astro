/**
 * The Journal (/blog/): its categories, authors and page text. The articles
 * themselves are Markdown files in src/content/blog (src/content.config.ts);
 * src/lib/blog.ts reads them.
 *
 * NOTE: the view counts in each article are placeholders until the site
 * counts real reads.
 */
import { journalHref } from './pages';

export const categories = [
  { id: 'web-design', label: 'Web Design' },
  { id: 'development', label: 'Development' },
  { id: 'ai-automation', label: 'AI & Automation' },
  { id: 'branding', label: 'Branding' },
  { id: 'growth', label: 'Growth' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];
export const categoryIds = categories.map((category) => category.id) as [CategoryId, ...CategoryId[]];
export const categoryLabel = (id: CategoryId): string =>
  categories.find((category) => category.id === id)?.label ?? id;

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Looks for src/assets/team/<photo>.jpg; without one the initials show */
  photo?: string;
  /** Show the studio's mark instead of a photo or initials */
  mark?: boolean;
}

export const authors = [
  {
    id: 'shahriar',
    name: 'Shahriar',
    role: 'Founder & Creative Director',
    bio: 'Designs and builds websites, brands and automations for growing businesses, and writes about what actually moves the numbers.',
    photo: 'shahriar',
  },
  {
    id: 'studio',
    name: 'Asterdino Studio',
    role: 'Design & engineering team',
    bio: 'The designers, developers and marketers behind Asterdino, sharing what we learn on client projects.',
    mark: true,
  },
] as const satisfies readonly Author[];

export type AuthorId = (typeof authors)[number]['id'];
export const authorIds = authors.map((author) => author.id) as [AuthorId, ...AuthorId[]];
export const getAuthor = (id: AuthorId): Author => authors.find((author) => author.id === id) ?? authors[0];

/** "page-speed" → "page speed" */
export const tagLabel = (tag: string): string => tag.replace(/-/g, ' ');

/** /blog/?category=web-design opens the archive filtered; /blog/?q=page+speed
 *  opens it searched (an article's tags link to a search for the tag) */
export const categoryHref = (id: CategoryId): string => `${journalHref}?category=${id}`;
export const tagHref = (tag: string): string =>
  `${journalHref}?${new URLSearchParams({ q: tagLabel(tag) }).toString()}`;

export const blogPage = {
  seo: {
    title: 'Journal',
    description:
      'Practical reads on web design, development, AI automation, branding and growth from the Asterdino studio.',
  },
  crumb: 'Journal',
  eyebrow: 'Blog',
  title: 'News and updates from the Asterdino team',
  filter: {
    label: 'Filter by category',
    /** The first chip, before its count: "All (7)" */
    all: 'All',
    search: {
      label: 'Search articles',
      placeholder: 'Search articles',
      clear: 'Clear search',
    },
    sort: {
      label: 'Sort',
      options: [
        { value: 'newest', label: 'Newest' },
        { value: 'oldest', label: 'Oldest' },
        { value: 'popular', label: 'Most read' },
      ],
    },
    /** The heading over the grid with no category or search, by sort */
    heading: {
      newest: 'Latest articles',
      oldest: 'Oldest articles',
      popular: 'Most read articles',
    },
    /** The heading while searching: Results for “seo” */
    results: (query: string) => `Results for “${query}”`,
    /** "6 articles" */
    count: (count: number) => `${count} ${count === 1 ? 'article' : 'articles'}`,
    empty: {
      title: 'Nothing matches that yet',
      text: 'Try another word, or clear the search and pick a category.',
      reset: 'Show all articles',
    },
  },
  featured: 'Featured',
};

export const postPage = {
  /** The breadcrumb trail's middle crumb */
  crumb: blogPage.crumb,
  readTime: (minutes: number) => `${minutes} min read`,
  /** The details strip's reading time: "6 min" */
  minutes: (minutes: number) => `${minutes} min`,
  views: 'views',
  updated: 'Updated',
  toc: 'On this page',
  tags: 'Tagged',
  share: {
    label: 'Share',
    linkedin: 'Share on LinkedIn',
    x: 'Share on X',
    facebook: 'Share on Facebook',
    copy: 'Copy link',
    copied: 'Link copied',
  },
  writtenBy: 'Written by',
  /** The details strip under the lead */
  facts: {
    published: 'Published',
    readTime: 'Reading time',
    views: 'Views',
  },
  summarize: {
    label: 'Summarize with',
    /** The link's name: "Summarize with ChatGPT (opens in a new tab)" */
    link: (assistant: string) => `Summarize with ${assistant} (opens in a new tab)`,
    prompt: (title: string, url: string) =>
      `Summarise the article "${title}" (${url}) from the Asterdino Journal: the main points and the practical takeaways.`,
  },
  related: {
    eyebrow: 'Keep reading',
    title: 'More good reads',
    all: 'All articles',
  },
};
