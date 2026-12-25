import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per article in src/content/posts/. The file name is the web address.
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(260),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      image: image(),
      categories: z.array(z.string()).default(["education"]),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});
export const collections = { posts };
