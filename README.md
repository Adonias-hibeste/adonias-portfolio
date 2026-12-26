# Adonias Hibeste — Portfolio

Personal site for a Full-Stack AI Developer. Next.js 15 (App Router), TypeScript, Tailwind CSS 4.
No database: content lives in `lib/` and in the files listed below.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build && npm start
```

## The "Ask me" assistant

A small RAG system, built from scratch:

1. **Knowledge base** — `lib/knowledge.ts`. Every fact comes from the CV and project write-ups.
2. **Retrieval** — `lib/retrieval.ts`. A BM25 search over the knowledge base with keyword boosting. No vector DB needed at this size.
3. **Generation** — `app/api/chat/route.ts`. Sends the top 3 passages to an LLM with strict "answer only from context" rules and streams the answer back word by word, with sources.
4. **Guardrails** — questions that don't match the knowledge base never reach the LLM; the assistant says it doesn't know. Rate limit: 20 questions per 10 minutes per IP. Questions capped at 500 characters.
5. **Evals** — `npm run eval` runs 26 real visitor questions and checks the right passage is retrieved (including off-topic questions that must be refused).

### Turn on the LLM

Copy `.env.example` to `.env.local` and add a key:

```
LLM_API_KEY=sk-or-...
LLM_BASE_URL=https://openrouter.ai/api/v1
LLM_MODEL=openrouter/free
```

Any OpenAI-compatible API works (OpenRouter, OpenAI, Groq, Together…).
**Without a key the assistant still works:** it answers with the best matching passage.

On Vercel, add the same variables under Project → Settings → Environment Variables.

## Design

The design rules are in `PORTFOLIO_DESIGN_SPEC.md`: colours, type, spacing, sections and what must not be added.
The tokens live in `app/globals.css`. Measurements and audit scores are in `docs/design-notes.md`.

## Edit content

| What | File |
|---|---|
| Name, email, links, opening sentences, services, how I work, experience | `lib/site.ts` |
| Client projects and their short pages | `lib/projects.ts` |
| What the assistant knows | `lib/knowledge.ts` (project facts are added automatically) |
| Colours, type, spacing | `app/globals.css` |
| CV PDF | `public/cv/Adonias_Hibeste_CV.pdf` |

After changing what the assistant knows, add a question to `scripts/eval-chat.ts` and run `npm run eval`.

## Content that is supplied as files

A section or slot is left out while its file is missing. Nothing shows a placeholder.

| What | File | Where it appears |
|---|---|---|
| Photo | `public/images/adonias.jpg` | The opening of the home page, cropped to 4:5 |
| Reviews | `content/reviews.json` | The Reviews section (the first three are shown) |
| Product case studies | `content/case-studies/*.md` | The Selected work section and `/work/<file name>` |
| Upwork profile | `links.upwork` in `lib/site.ts` | The link rows and the Reviews section |

### Reviews

```json
[
  { "quote": "The words of the review, unedited.", "who": "Client name or company, country", "when": "Mar 2026" }
]
```

### Product case studies

One markdown file per product. The file name is the address: `content/case-studies/my-product.md`
becomes `/work/my-product`. The first three, by `order`, are shown on the home page.

```md
---
title: Product name
result: One sentence that leads with the result.
role: Solo developer
year: 2026
stack: TypeScript, Node.js, Supabase
status: Own product, working first version
image: /case-studies/my-product/main.png
imageAlt: What the screenshot shows
clip: /case-studies/my-product/demo.mp4
order: 1
---

## The problem

## What I built

## Decisions

### The first choice

## Proof

## Status
```

- `image` and `clip` are paths under `public/`. `clip` is optional and is shown in place of the main image.
- An image is shown only when the file exists and `imageAlt` is written.
- Screenshots: captured from the real running product, 16:10, at 2x, with no device frame.
- Inside the text, `![alt text](/path/in/public.png)` adds a screenshot and a `.mp4` path adds a clip.
- The Stack section is added from `stack` unless the file has its own `## Stack` heading.

## Add a client project

1. Put screenshots in `public/projects/<slug>/`.
2. Add an entry to `projects` in `lib/projects.ts`, with alt text for each screenshot.
3. Add keywords for it in `projectKeywords` in `lib/knowledge.ts`, then `npm run eval`.

## Deploy (Vercel)

```bash
git init && git add . && git commit -m "Portfolio v2"
# create an empty GitHub repo, then:
git remote add origin https://github.com/Adonias-hibeste/<repo>.git
git push -u origin main
```

Import the repo at vercel.com/new, add the environment variables, deploy.
Set `NEXT_PUBLIC_SITE_URL` to your final domain so SEO links are correct.

## Motion and accessibility

Links and the one button change colour over 120 ms. Nothing else moves, and that change is
switched off for visitors who set "reduce motion" on their device.
Every page has a skip link, one `h1`, and a visible focus ring on every link and control.
