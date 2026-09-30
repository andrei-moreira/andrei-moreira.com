import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../data/site";
import { getPosts } from "../utils/posts";

export async function GET(context: APIContext) {
	const posts = await getPosts();
	return rss({
		title: SITE.name,
		description: SITE.description,
		site: context.site ?? SITE.url,
		customData: "<language>pt-br</language>",
		items: posts.map((p) => ({
			title: p.data.title,
			description: p.data.description,
			pubDate: p.data.published,
			link: `/posts/${p.id}/`,
			categories: [p.data.category, ...p.data.tags],
		})),
	});
}
