// src/content.config.ts
import { defineCollection, z, type SchemaContext } from 'astro:content';
// 新しい「glob」ローダーをインポート
import { glob } from 'astro/loaders';

const baseSchema = ({ image }: SchemaContext) => z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.date(),
  updatedDate: z.date().optional(),
  thumbnail: image(), 
});

export const collections = {
  // loader を使って、各フォルダを読み込むように修正
  'gadget': defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/gadget" }),
    schema: baseSchema
  }),
  'food': defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/food" }),
    schema: baseSchema
  }),
  'programming': defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/programming" }),
    schema: baseSchema
  }),
};