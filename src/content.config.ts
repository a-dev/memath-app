import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

/** Privacy policy and Terms of use. Files live in `<lang>/`; the id is `en/privacy`, `de/privacy`. */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lastUpdated: z.union([z.coerce.date(), z.string().startsWith('[TODO')]),
    lang: z.enum(['en', 'es', 'de', 'ja']).default('en'),
  }),
});

/** Help page sections. `anchor` is the stable link target; it never follows the title. */
const help = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/help' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    anchor: z.string().regex(/^[a-z0-9-]+$/),
    lang: z.enum(['en', 'es', 'de', 'ja']).default('en'),
    /** File name in src/assets/app-screens/{lang}/{light,dark}/, without `.png`. */
    screen: z.string().optional(),
    screenAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { legal, help };
