# Adonias Hibeste — Portfolio

Personal site for a Full-Stack AI Developer. Next.js 15 (App Router), TypeScript, Tailwind CSS 4.
No database: all content lives in `lib/`.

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

## Edit content

| What | File |
|---|---|
| Name, email, links, stats, experience, reviews | `lib/site.ts` |
| Projects and case studies | `lib/projects.ts` |
| What the assistant knows | `lib/knowledge.ts` (project facts are added automatically) |
| Colours, animations | `app/globals.css` |
| CV PDF | `public/cv/Adonias_Hibeste_CV.pdf` |

After changing what the assistant knows, add a question to `scripts/eval-chat.ts` and run `npm run eval`.

## Add a new project (e.g. when Nexi ships)

1. Put screenshots in `public/projects/<slug>/`.
2. Add an entry to `projects` in `lib/projects.ts`.
3. Optionally feature it on the home page: `featuredSlug` / `homeGridSlugs` in the same file.
4. Add keywords for it in `projectKeywords` in `lib/knowledge.ts`, then `npm run eval`.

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

All animations are CSS (no animation library): headline word reveal, scroll-driven section reveals,
hover lifts, a rotating border on the chat, an infinite tech marquee and streamed chat answers.
Everything turns off for visitors who set "reduce motion" on their device.
