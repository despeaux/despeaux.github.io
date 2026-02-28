import { z, defineCollection } from 'astro:content';

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    links: z.array(z.string()).default([]),
  }),
});

const journal = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    mood: z.enum(['great', 'good', 'okay', 'bad', 'terrible']).optional(),
    links: z.array(z.string()).default([]),
  }),
});

export const collections = { notes, journal };
