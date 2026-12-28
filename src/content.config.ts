import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const base = {
  title: z.string(),
  published: z.boolean().default(true),
  featured: z.boolean().default(false),
  order: z.number().default(100),
  year: z.number().optional(),
  cover: z.string().optional(),
  video: z.string().optional(),
  alt: z.string().optional(),
  category: z.string().optional(),
};

const professional_projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/professional_projects' }),
  schema: z.object(base),
});

const artistic_projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artistic_projects' }),
  schema: z.object({
    ...base,
    size: z.enum(['normal', 'wide', 'large', 'tall']).default('normal'),
  }),
});

export const collections = { professional_projects, artistic_projects };
