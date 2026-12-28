import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const workflows = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/workflows',
    // Default id uses frontmatter slug, which collides across en/ and zh/ copies.
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    slug: z.string(),
    locale: z.enum(['en', 'zh']),
    title: z.string(),
    summary: z.string(),
    category: z.enum(['sales', 'catalog', 'growth']),
    status: z.enum(['blueprint', 'live', 'coming-soon']),
    inputs: z.array(z.string()),
    outputs: z.array(z.string()),
    humanReviewPoints: z.array(z.string()),
    integrations: z.array(z.string()),
    acceptanceMetrics: z.array(z.string()),
    estimatedTimeSaved: z.string(),
    order: z.number(),
    /** Detail-page meta bar: who the workflow is for. */
    targetTeam: z.string().optional(),
    /** Pilot window, agreed after discovery. */
    pilotDuration: z.string().optional(),
    /** How a person is involved: every item, sampling, or exception queue only. */
    humanReviewMode: z.enum(['every', 'sample', 'exception']).optional(),
    /** Short spec-row cells (homepage + catalog). */
    specInput: z.string().optional(),
    specWrite: z.string().optional(),
    specReview: z.string().optional(),
    /** Detail page: current process vs pilot, one line each. */
    todayFlow: z.array(z.string()).optional(),
    pilotFlow: z.array(z.string()).optional(),
    /** Detail page: the four handoff nodes for this workflow. */
    flowNodes: z.array(z.object({ title: z.string(), desc: z.string() })).optional(),
    /** Detail page: exception fallbacks, grouped by reason. */
    exceptions: z.array(z.object({ reason: z.string(), fallback: z.string() })).optional(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { workflows };
