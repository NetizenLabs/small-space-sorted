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
    // Hero photo (real photography only, per brand guidelines).
    // File lives in public/images/; width/height are the real pixel
    // dimensions, rendered as attributes so the page does not shift
    // while the image loads. imageCredit names the photographer/source
    // and is shown under the photo.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCredit: z.string().optional(),
    imageWidth: z.number().optional(),
    imageHeight: z.number().optional(),
  }),
});

export const collections = { articles };
