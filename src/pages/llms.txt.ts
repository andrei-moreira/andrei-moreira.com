import type { APIRoute } from "astro";
import { SITE } from "../data/site";
import { PROJECTS } from "../data/projects";
import { getPosts } from "../utils/posts";

// Padrão llms.txt (llmstxt.org): um índice em Markdown do site, pensado para LLMs.
export const GET: APIRoute = async () => {
	const posts = await getPosts();
	const u = (p: string) => new URL(p, SITE.url).href;
	const txt = `# ${SITE.name}

> ${SITE.role}. ${SITE.description}

Site pessoal de Andrei Moreira (${SITE.city}). Carreira na intersecção entre análise de dados e estratégia de negócios: consultoria de S&OP e planejamento de demanda, produtos de dados e Analytics no setor bancário e de pagamentos, gestão de P&L. Contato: ${SITE.email} · LinkedIn: ${SITE.linkedin} · GitHub: ${SITE.github}

## Páginas

- [Sobre](${u("/about/")}): trajetória, habilidades e resultados por área de atuação
- [Projetos](${u("/projects/")}): projetos de dados e apps pessoais em andamento
- [Blog](${u("/blog/")}): lista de posts

## Posts (Markdown)

${posts.map((p) => `- [${p.data.title}](${u(`/posts/${p.id}.md`)}): ${p.data.description}`).join("\n")}

## Projetos

${PROJECTS.map((p) => `- ${p.title} (${p.status}): ${p.description}`).join("\n")}

## Optional

- [RSS](${u("/rss.xml")})
- [Sitemap](${u("/sitemap-index.xml")})
`;
	return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
