import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

/** Posts publicados, do mais novo para o mais antigo. Rascunhos (draft: true) só aparecem no `pnpm dev`. */
export async function getPosts(): Promise<Post[]> {
	const all = await getCollection("posts", ({ data }) => import.meta.env.DEV || !data.draft);
	return all.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

export function readingTime(body = ""): string {
	const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
	return `${Math.max(1, Math.round(words / 200))} min de leitura`;
}

const fmt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
export const formatDate = (d: Date) => fmt.format(d).replace(/\./g, "");
