import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Posts = arquivos .md em src/content/posts/. Mesmo frontmatter dos rascunhos do cofre.
const posts = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
	schema: z.object({
		title: z.string(),
		published: z.coerce.date(),
		updated: z.coerce.date().optional(),
		description: z.string(),
		image: z.string().optional(), // caminho em /public, ex.: /images/posts/capa.webp
		tags: z.array(z.string()).default([]),
		category: z.string().default("Geral"),
		draft: z.boolean().default(false),
		lang: z.string().default("pt"),
	}),
});

export const collections = { posts };
