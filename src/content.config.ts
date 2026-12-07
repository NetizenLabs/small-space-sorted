import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    hub: z.enum([
      "closet",
      "pantry-kitchen",
      "laundry",
      "bathroom",
      "entryway",
      "small-bedroom",
      "start-here",
    ]),
    type: z.enum(["guide", "comparison", "roundup"]).default("guide"),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    outline: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
