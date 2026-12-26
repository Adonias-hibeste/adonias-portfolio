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

## The "Ask this site" assistant

It sits near the top of the home page. It is a small RAG system, built from scratch:

1. **Knowledge base** — `lib/knowledge.ts`. Facts about Adonias come from the CV. Projects are only the ones on the site: the case studies in `content/case-studies/` and the client projects in `lib/projects.ts`. Reviews, Upwork facts and the client questions are added when their files exist in `content/`. A confidential project is never added.
2. **Retrieval** — `lib/retrieval.ts`. A BM25 search over the knowledge base with keyword boosting. No vector DB needed at this size.
3. **Generation** — `app/api/chat/route.ts`. Sends the top 3 passages to an LLM with strict "answer only from context" rules and streams the answer back word by word. Each answer shows its sources as links: the CV, a case study page, or a section of the site.
4. **Guardrails** — questions that don't match the knowledge base never reach the LLM; the assistant says it doesn't know. Rate limit: 20 questions per 10 minutes per IP. Questions capped at 500 characters.
5. **Evals** — `npm run eval` runs 42 visitor questions, 12 of them in Amharic, and checks the right passage is retrieved (including off-topic questions that must be refused).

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

### Amharic questions

The assistant also answers questions written in Amharic.

- `lib/retrieval.am.ts` maps Amharic word stems to the English search words, so the same search finds the passage.
- `lib/knowledge.am.ts` holds the answers, written by hand in Amharic, one for each passage.
- The free model writes broken Amharic, so it is not used for Amharic. To let a model write these answers too,
  set `LLM_MODEL_AM` to the name of one that writes good Amharic. Without it nothing Amharic is sent to a model.

## The contact form

The form in the Contact band sends the message to your inbox through [Resend](https://resend.com), a mail service.

| Variable | Needed | What it is |
|---|---|---|
| `RESEND_API_KEY` | Yes | An API key from a Resend account |
| `CONTACT_TO` | No | Where messages go. Default: the email in `lib/site.ts` |
| `CONTACT_FROM` | No | The sender. Default: `Portfolio <onboarding@resend.dev>` |

- With the default sender, Resend only delivers to the email address of the Resend account itself.
  So either open the Resend account with the address in `CONTACT_TO`, or verify a domain in Resend
  and set `CONTACT_FROM` to an address on it.
- Set the variables before the build, because the page checks for the key when it is built.
- **Without a key the form still works:** the button says "Write it in your email app" and opens the
  visitor's email app with the message filled in.
- Guards: a hidden field that only automated senders fill, 5 messages per hour per IP, and length limits.
- To show a "Book a call" button in the Contact band, set `links.booking` in `lib/site.ts`.

## Design

The design rules are in `PORTFOLIO_DESIGN_SPEC.md` (version 2, "Clear Paper"): colours, type, spacing,
components, sections and what must not be added.
The tokens live in `app/globals.css`. Measurements and audit scores are in `docs/design-notes.md`.

The brand colour is emerald, with lime for small details on it. It fills the band at the top and bottom of every
page, the image wells and the primary button. To change it, change `--accent`, `--band`, `--band-label` and
`--band-detail` at the top of `app/globals.css`.

### Light and dark

The site starts in the theme the visitor's device uses. The sun and moon button in the header changes it, and
the choice is kept in the browser. Both sets of colours are at the top of `app/globals.css`. The dark set is
written twice, once for the button and once for the device setting, so change both.
The assistant window is dark in both themes. Its colours are under `.chat` in the same file.

## Pages

| Address | What it is |
|---|---|
| `/` | Home: opening, facts band, Ask this site, Selected work, Client work, How I can help, Proof, Questions clients ask, About, Contact band with the form |
| `/work` | All work: every project, newest first, as large screenshots with filter chips |
| `/work/<slug>` | A case study |
| `/am`, `/am/work`, `/am/work/<slug>` | The same pages in Amharic |

Each page is written once, in `components/pages/Pages.tsx`, and takes the language as a setting. The route files
in `app/(en)` and `app/(am)` only choose the language. The link in the header opens the same page in the other language.

## Edit content

| What | File |
|---|---|
| Name, email, links, opening text, the six facts, assistant text, services, About paragraphs, experience, contact text | `lib/site.ts` |
| Client projects | `lib/projects.ts` |
| Your photo, and the small round one in the assistant | `public/images/adonias.jpg` and `public/images/adonias-avatar.jpg` |
| Labels and button texts in English | `lib/text.ts` |
| All page text in Amharic | `lib/text.am.ts` |
| Client projects in Amharic | `lib/projects.am.ts` |
| The assistant's answers in Amharic | `lib/knowledge.am.ts` |
| Amharic words the assistant understands | `lib/retrieval.am.ts` |
| What the assistant knows about Adonias | `lib/knowledge.ts` (projects, reviews and questions are added automatically) |
| Colours, type, spacing | `app/globals.css` |
| CV PDF | `public/cv/Adonias_Hibeste_CV.pdf` |

After changing what the assistant knows, add a question to `scripts/eval-chat.ts` and run `npm run eval`.

## Content that is supplied as files

A section is left out while its file is missing. Nothing shows a placeholder.

| File | Holds | Where it appears |
|---|---|---|
| `content/case-studies/*.md` | Product case studies | Selected work, All work, the case study pages, the assistant |
| `public/work/<slug>/` | `cover.png` (or `.jpg`, `.webp`), other screenshots, `clip.mp4`, `clip.vtt` | Cards, All work, the case study page |
| `content/upwork.json` | Badge, job success, jobs, hours, profile link | Proof, and the Upwork link in Contact |
| `content/reviews.json` | Quote, name, role, source, date | Proof (the first three are shown) |
| `content/faq.md` | Questions and answers | Questions clients ask (the first five are shown) |

### Product case studies

One markdown file per product. The file name is the address: `content/case-studies/salesval.md`
becomes `/work/salesval`. On the home page the first one, by `order`, is the featured card and the
next two are cards.

```md
---
title: SalesVal
type: AI agent
category: ai-agents
year: 2026
result: One sentence with a real number.
summary: Two or three sentences for the list on the All work page.
role: Design and build
stack: TypeScript, Node.js, PostgreSQL
status: Demo with sample data. The WhatsApp channel runs in a simulator.
flow: Message, Search listings, Check numbers, Reply or hand off
coverAlt: What the cover screenshot shows
order: 1
---

## The problem

## What I built

## How it works

## Decisions

### The first choice

## Proof

## Status
```

- `category` is one of `ai-agents`, `document-assistants`, `saas`, `mobile`. It decides which filter on `/work` shows the project. A filter with no project is not shown.
- Leave `client` out for an own product. The label line then says "Own product". With `client: Name` it shows the client.
- `flow` is three to five steps, separated by commas. It is shown on the card, and larger under "How it works". When the file has no "How it works" heading, that section is added after "What I built".
- The cover is `public/work/<slug>/cover.png`, 16:10, at 2x, from the real running demo. It is shown only when `coverAlt` is written.
- A video is shown at the top when `public/work/<slug>/clip.mp4` exists and there is a cover for its poster. Add `clip.vtt` beside it for the captions track. It never plays by itself.
- Inside the text, `![alt text](/work/<slug>/name.png)` adds a screenshot at full width.
- The Stack section is added from `stack` unless the file has its own `## Stack` heading.

### A confidential project

Add `confidential: true` to the front matter. The All work page then shows a blurred image, the line
"Confidential project", the type and the year, and nothing else. It gets no page, no card on the home
page, and the assistant is told nothing about it.

The image file in `public/` can still be opened by anyone who knows its address, and the folder name is
part of that address. So use a folder name that does not name the client, and supply an image that is
already safe to show.

### Upwork facts

```json
{ "badge": "Top Rated", "jobSuccess": "100%", "jobs": 12, "hours": 340, "profile": "https://www.upwork.com/freelancers/..." }
```

Any fact left out is not shown. Use the real numbers from the profile.

### Reviews

```json
[
  { "quote": "The words of the review. One **phrase** may be marked.", "name": "Client name", "role": "Founder, Company", "source": "Upwork, 5.0", "date": "Jul 2026" }
]
```

### Questions clients ask

```md
## How long does a first version take?

The answer, in one or two short paragraphs.

## The next question?

Its answer.
```

## Add a client project

1. Put screenshots in `public/projects/<slug>/`.
2. Add an entry to `projects` in `lib/projects.ts`, with `type`, `category` and alt text for each screenshot.
3. Add keywords for it in `projectKeywords` in `lib/knowledge.ts`, then `npm run eval`.
4. Add its Amharic text in `lib/projects.am.ts` and its Amharic passage in `lib/knowledge.am.ts`.

The home page shows one card for each client. The list is `homeClientSlugs` in `lib/projects.ts`.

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

Links, buttons and card borders change colour over 120 ms. Three dots move while the assistant prepares an
answer. Nothing else moves, and both are switched off for visitors who set "reduce motion" on their device.
Every page has a skip link, one `h1`, and a visible focus ring on every link and control.
The mobile menu and the work filter are plain buttons, so they work by keyboard.
