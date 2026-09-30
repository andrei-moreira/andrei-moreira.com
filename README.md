# andrei-moreira.com

Site pessoal de Andrei Moreira — Astro + Vercel, no padrão visual do cofre (Petróleo & Âmbar, Inter + Source Serif 4, tema claro por padrão).

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Posts | `src/content/posts/<slug>.md` (frontmatter: title, published, description, image, tags, category, draft) |
| Imagens | `public/images/` (capas em `public/images/posts/`) |
| Nome, links, e-mail | `src/data/site.ts` |
| Projetos | `src/data/projects.ts` |
| Página Sobre | `src/pages/about.astro` |
| Padrão visual | `public/ds/` — **cópia** de `00_Meta/Design/dist/` do cofre. Não edite aqui: mude no cofre e copie de novo |
| Estilo só do site | `src/styles/site.css` (cores só via `var(--ds-*)`) |
| Redirects do WordPress antigo | `vercel.json` |

## Publicar

```
pnpm install      # 1ª vez
pnpm dev          # prévia em http://localhost:4321 (mostra rascunhos)
git add -A && git commit -m "..." && git push   # a Vercel publica sozinha
```

Para LLMs: `/llms.txt` e cada post em Markdown puro em `/posts/<slug>.md`.
