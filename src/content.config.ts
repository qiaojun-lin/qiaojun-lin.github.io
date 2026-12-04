import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    journal: z.string().optional(),
    year: z.number(),
    status: z.enum(["published", "accepted", "under-review", "preprint"]).default("published"),
    doi: z.string().optional(),
    url: z.string().optional(),
    pdf: z.string().optional(),
    topics: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    sortDate: z.string().optional()
  })
});

const murmur = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/murmur" }),
  schema: z.object({
    title: z.string().default(""),
    date: z.coerce.date(),
    category: z.enum(["Life", "Travel", "Research Life", "Thoughts", "Photography"]).default("Thoughts"),
    pseudonym: z.string().default("a small note"),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false)
  })
});

const gallery = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/gallery" }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    category: z.enum(["Research", "Conferences", "Travel", "Everyday"]),
    date: z.coerce.date().optional(),
    caption: z.string().optional()
  })
});

const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    order: z.number().default(99),
    image: z.string().optional(),
    summary: z.string()
  })
});

export const collections = { publications, murmur, gallery, research };
