import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/post' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().nullable().optional(),
    draft: z.boolean().default(false),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    lead: z.string().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    description: z.string().nullable().optional(),
    sidebar: z.union([z.boolean(), z.enum(['left', 'right'])]).default(false),
    authorbox: z.boolean().optional(),
    menu: z.string().optional(),
  }),
});

export const collections = { posts, pages };
