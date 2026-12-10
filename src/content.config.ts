/**
 * Content collections.
 *
 * blog: the Journal's articles, one Markdown file each in src/content/blog.
 * The file name is the post's address: building-a-faster-store.md →
 * /blog/building-a-faster-store/. Categories and authors are the ids in
 * src/data/blog.ts; a cover photo is picked up from
 * src/assets/blog/<file name>.jpg (see its README), else generated art.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { authorIds, categoryIds } from './data/blog';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences: the card's excerpt, the lead and the meta description */
    description: z.string(),
    category: z.enum(categoryIds),
    /** Lower case, words joined by dashes: "page-speed" */
    tags: z.array(z.string().regex(/^[a-z0-9-]+$/)).default([]),
    author: z.enum(authorIds),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Placeholder until the site counts real reads */
    views: z.number().int().nonnegative().default(0),
    /** The archive's featured card; the newest featured post wins */
    featured: z.boolean().default(false),
    /** The generated cover shown until src/assets/blog/<id>.jpg exists */
    art: z.enum(['bars', 'prism', 'orbs', 'rings', 'grid', 'waves', 'ribbons']).default('orbs'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
