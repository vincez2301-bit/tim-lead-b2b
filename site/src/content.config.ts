import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { TOPIC_SLUGS } from "./data/blog";

// Bài blog dịch từ blog Epidemic Sound: mỗi bài một tệp Markdown trong src/content/blog.
const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().max(120),
    /** Tiêu đề ngắn cho kết quả tìm kiếm, khi title dài hơn 65 ký tự. */
    seoTitle: z.string().max(60).optional(),
    description: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    source: z.string().url().startsWith("https://www.epidemicsound.com/blog/"),
    topic: z.enum(TOPIC_SLUGS),
    cover: z.string().url().optional(),
  }),
});

export const collections = { blog };
