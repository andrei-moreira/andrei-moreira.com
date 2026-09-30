import type { APIRoute } from "astro";
import { getPosts } from "../../utils/posts";

// Cada post também existe em Markdown puro (/posts/<slug>.md): leitura limpa para LLMs.
export async function getStaticPaths() {
	return (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = ({ props }) => {
	const { post } = props as { post: Awaited<ReturnType<typeof getPosts>>[number] };
	const d = post.data;
	const head = [
		`# ${d.title}`,
		"",
		`> ${d.description}`,
		"",
		`Autor: Andrei Moreira · Publicado: ${d.published.toISOString().slice(0, 10)} · Categoria: ${d.category}` +
			(d.tags.length ? ` · Tags: ${d.tags.join(", ")}` : ""),
		`URL: https://andrei-moreira.com/posts/${post.id}/`,
		"",
	].join("\n");
	return new Response(`${head}\n${(post.body ?? "").trim()}\n`, {
		headers: { "Content-Type": "text/markdown; charset=utf-8" },
	});
};
