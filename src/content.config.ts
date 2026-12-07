import { postCategories, workCategories } from "./lib/archive-categories"
import { glob } from "astro/loaders"
import { defineCollection, reference } from "astro:content"
import { z } from "astro/zod"

const postCategoriesKeys = Object.keys(postCategories) as (keyof typeof postCategories)[]
const workCategoriesKeys = Object.keys(workCategories) as (keyof typeof workCategories)[]

const authors = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/authors" }),
  schema: z.object({
    name: z.string(),
    bio: z.string(),
  }),
})

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).optional(),
      topic: z.enum(postCategoriesKeys).optional(),
      authors: z.array(reference("authors")),
      image: image().optional(),
      draft: z.boolean().optional(),
      path: z.string().regex(/^\/.+\/$/),
    }),
})

const news = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/news" }),
  schema: ({ image }) =>
    z.object({
      date: z.coerce.date(),
      datePrecision: z.literal("month").optional(),
      link: z.string().startsWith("/").or(z.url()).optional(),
      description: z.string().optional(),
      linkLabel: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().min(1).optional(),
    }).refine(({ image, imageAlt }) => !image || imageAlt, {
      path: ["imageAlt"],
      message: "Add alternative text for the news snapshot.",
    }),
})

const work = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      period: z.string().optional(),
      categories: z.array(z.enum(workCategoriesKeys)).optional(),
      summary: z.string().optional(),
      bookImages: z.object({
        covers: z.array(z.object({
          image: image(),
          alt: z.string().min(1),
        })).min(1).max(2),
        preface: z.object({
          image: image(),
          alt: z.string().min(1),
        }).optional(),
      }).optional(),
      image: image().optional(),
      imageAlt: z.string().min(1).optional(),
    }).refine(({ image, imageAlt }) => !image || imageAlt, {
      path: ["imageAlt"],
      message: "Add alternative text for the project snapshot.",
    }),
})

export const collections = { authors, blog, news, work }
