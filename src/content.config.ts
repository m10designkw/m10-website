import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const imageItem = z.object({
  file: z.string(), // e.g. ./079-02-2000.webp (the 1200 and 600 versions sit beside it)
  alt_ar: z.string(),
  alt_en: z.string(),
});

const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title_ar: z.string(),
    title_en: z.string(),
    slug: z.string(),
    number: z.string().optional(), // studio project number, e.g. "079"
    type: z.enum(['villa', 'interior', 'renovation', 'inspect']),
    area_ar: z.string(),
    area_en: z.string(),
    country_ar: z.string().optional(),
    country_en: z.string().optional(),
    year: z.number().nullable().optional(),
    status: z.enum(['design', 'under-construction', 'built']).nullable().optional(), // empty until Fahad confirms
    plot_m2: z.number().nullable().optional(),
    floors: z.number().nullable().optional(),
    cover: z.string(),
    cover_alt_ar: z.string(),
    cover_alt_en: z.string(),
    gallery: z.array(imageItem).default([]),
    video: z.string().url().optional(), // YouTube link
    night: imageItem.optional(), // blue-hour version of the cover, for the day/night slider
    plan: imageItem.optional(), // furnished top-down plan, never a measured drawing
    plan_floor: z.enum(['ground', 'first']).default('ground'), // which floor the plan shows
    story_need_ar: z.string().default(''), // what the family asked for (shown only when filled)
    story_need_en: z.string().default(''),
    story_solution_ar: z.string().default(''), // how the design answered it
    story_solution_en: z.string().default(''),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    client_consent: z.boolean().default(false),
    draft: z.boolean().default(true),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title_ar: z.string(),
    title_en: z.string(),
    order: z.number(),
    status: z.enum(['live', 'soon', 'hidden']).default('live'),
    summary_ar: z.string(),
    summary_en: z.string(),
    deliverables_ar: z.array(z.string()).default([]),
    deliverables_en: z.array(z.string()).default([]),
    // Real examples from published projects: images live in that project's folder.
    examples: z
      .array(
        z.object({
          project: z.string(), // project folder id, e.g. villa-069-wadi-al-banat
          file: z.string(), // e.g. ./villa-069-wadi-al-banat-plan-ground-2000.webp
          label_ar: z.string(),
          label_en: z.string(),
          alt_ar: z.string(),
          alt_en: z.string(),
        }),
      )
      .default([]),
    page: z.string().optional(), // a dedicated page for this service, e.g. /consultation/
  }),
});

export const collections = { projects, services };
