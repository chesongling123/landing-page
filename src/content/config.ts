import { defineCollection, z } from 'astro:content';

const cases = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    order: z.number(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    hasScreenshot: z.boolean().default(false),
  }),
});

export const collections = { cases };
