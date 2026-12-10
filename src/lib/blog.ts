/**
 * Reads the Journal's articles (the `blog` collection) and shapes them for
 * the cards and pages: newest first, drafts left out of the build, with
 * the address, reading time, author, category label and cover photo
 * resolved once.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { journalHref } from '../data/pages';
import { categoryLabel, getAuthor, tagLabel, type Author } from '../data/blog';
import { findImage } from './images';

export type PostEntry = CollectionEntry<'blog'>;

export interface Post {
  id: string;
  href: string;
  title: string;
  description: string;
  category: PostEntry['data']['category'];
  categoryLabel: string;
  tags: string[];
  author: Author;
  date: Date;
  updated?: Date;
  views: number;
  featured: boolean;
  art: PostEntry['data']['art'];
  /** src/assets/blog/<id>.jpg, when there is one */
  cover?: ImageMetadata;
  /** Whole minutes at about 220 words a minute, never under one */
  minutes: number;
  entry: PostEntry;
}

const WORDS_PER_MINUTE = 220;

export const postHref = (id: string): string => `${journalHref}${id}/`;

const readingMinutes = (body = ''): number => {
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

const toPost = (entry: PostEntry): Post => ({
  id: entry.id,
  href: postHref(entry.id),
  title: entry.data.title,
  description: entry.data.description,
  category: entry.data.category,
  categoryLabel: categoryLabel(entry.data.category),
  tags: entry.data.tags,
  author: getAuthor(entry.data.author),
  date: entry.data.date,
  updated: entry.data.updated,
  views: entry.data.views,
  featured: entry.data.featured,
  art: entry.data.art,
  cover: findImage('blog', entry.id),
  minutes: readingMinutes(entry.body),
  entry,
});

/** Every published article, newest first */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.map(toPost).sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** The newest article marked featured, or else the newest one */
export const pickFeatured = (posts: Post[]): Post | undefined =>
  posts.find((post) => post.featured) ?? posts[0];

/** Up to `count` other articles: the same category first, then the newest */
export function relatedPosts(post: Post, posts: Post[], count = 3): Post[] {
  const others = posts.filter((other) => other.id !== post.id);
  const sameCategory = others.filter((other) => other.category === post.category);
  const rest = others.filter((other) => other.category !== post.category);
  return [...sameCategory, ...rest].slice(0, count);
}

/** What the archive's search looks through: title, summary, category, tags
 *  and author, in lower case without accents (scripts/blog-filter.ts
 *  normalises the query the same way) */
export const searchText = (post: Post): string =>
  [post.title, post.description, post.categoryLabel, ...post.tags.map(tagLabel), post.author.name]
    .join(' ')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/** 1840 → "1.8k", 12400 → "12k", 920 → "920" */
export function formatViews(views: number): string {
  if (views < 1000) return String(views);
  const thousands = views / 1000;
  const rounded = thousands < 10 ? Math.round(thousands * 10) / 10 : Math.round(thousands);
  return `${rounded}k`;
}

/** "4 Dec 2026" */
export const formatDate = (date: Date): string =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "2026-12-04", for <time datetime> */
export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
