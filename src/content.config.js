// Content collections. Work cases: one Markdown file per case in src/content/work/.
// Start from src/content/work/_template.md (files starting with _ are not published).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KINDS, O } from './data/site.js';

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),                       // What changed, e.g. "A new venture for a building-materials group"
    summary: z.string(),                     // One line: what was delivered
    org: z.string(),                         // Name, or a description if under NDA
    kinds: z.array(z.enum(KINDS.map(k => k.id))).min(1),
    year: z.union([z.string(), z.number()]),
    role: z.string(),
    team: z.string().optional(),
    duration: z.string().optional(),
    offer: z.enum(O.map(o => o.slug)).optional(), // Links the case to a service page
    quote: z.object({ text: z.string(), by: z.string() }).optional(),
    order: z.number().default(100),          // Lower comes first on the Work page
    draft: z.boolean().default(false),       // true = not published yet
  }),
});

export const collections = { work };
