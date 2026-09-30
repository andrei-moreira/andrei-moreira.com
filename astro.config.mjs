import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
	site: "https://andrei-moreira.com",
	trailingSlash: "ignore",
	integrations: [sitemap()],
	markdown: {
		// Sem cores de destaque de sintaxe: o padrão visual do cofre proíbe hex solto.
		// Os blocos de código ganham o estilo .ds-code e o botão Copiar no layout do post.
		syntaxHighlight: false,
	},
});
