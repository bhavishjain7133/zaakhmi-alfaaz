import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const poems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/poems' }),
  schema: z.object({
    title: z.string(),
    genre: z.string(),
    date: z.coerce.string().optional(),
    hidden: z.boolean().optional().default(false),
    note: z.string().optional(),
    order: z.number().optional(),
    context: z.string().optional(),
  }),
});

export const collections = { poems };
