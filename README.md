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

1. **Knowledge base** — `lib/knowledge.ts` cuts the files in `content/` into passages. Facts about Adonias are in `content/profile.md`, in the words of the CV. Projects are the files in `content/case-studies/`. Reviews, Upwork facts and the client questions are added when their files exist. A confidential project is never added.
2. **Retrieval** — `lib/retrieval.ts`. A BM25 search over the knowledge base with keyword boosting. No vector DB needed at this size.
3. **Generation** — `app/api/chat/route.ts`. Sends the top 3 passages to an LLM, or the whole case study when the question is about a project, with strict "answer only from context" rules and streams the answer back word by word. Each answer shows its sources as links: the CV, a case study page, or a section of the site.
4. **Guardrails** — questions that don't match the knowledge base never reach the LLM; the assistant says it doesn't know. Rate limit: 20 questions per 10 minutes per IP. Questions capped at 500 characters.
5. **Evals** — `npm run eval` runs 58 visitor questions, 15 of them in Amharic, and checks the right passage is retrieved (including off-topic questions that must be refused).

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
- The answers are written by hand in Amharic: `content/profile.am.md`, and the `assistant` line of each file in `content/case-studies/am/`. A project without one is answered in English.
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
| `/work` | All work: every project, newest first, as large screenshots. Filter chips are shown from nine projects up |
| `/work/<slug>` | A case study |
| `/am`, `/am/work`, `/am/work/<slug>` | The same pages in Amharic |

Each page is written once, in `components/pages/Pages.tsx`, and takes the language as a setting. The route files
in `app/(en)` and `app/(am)` only choose the language. The link in the header opens the same page in the other language.

## Edit content

| What | File |
|---|---|
| Name, email, links, opening text, the six facts, assistant text, services, About paragraphs, experience, contact text | `lib/site.ts` |
| Projects | `content/case-studies/`, described below |
| Your photo, and the small round one in the assistant | `public/images/adonias.jpg` and `public/images/adonias-avatar.jpg` |
| Labels and button texts in English | `lib/text.ts` |
| All page text in Amharic | `lib/text.am.ts` |
| Projects in Amharic | `content/case-studies/am/` |
| The assistant's answers in Amharic | `content/profile.am.md` |
| Amharic words the assistant understands | `lib/retrieval.am.ts` |
| What the assistant knows about Adonias | `content/profile.md` (projects, reviews and questions are added automatically) |
| Colours, type, spacing | `app/globals.css` |
| CV PDF | `public/cv/Adonias_Hibeste_CV.pdf` |

After changing what the assistant knows, add a question to `scripts/eval-chat.ts` and run `npm run eval`.

## Content that is supplied as files

A section is left out while its file is missing. Nothing shows a placeholder.

| File | Holds | Where it appears |
|---|---|---|
| `content/case-studies/*.md` | Every project | Selected work, Client work, All work, the case study pages, the assistant |
| `content/profile.md` | Facts about Adonias | The assistant |
| `public/work/<slug>/` | Screenshots, `clip.mp4`, `clip.vtt`, `poster.png` | Cards, All work, the case study page |
| `content/upwork.json` | Badge, job success, jobs, hours, profile link | Proof, and the Upwork link in Contact |
| `content/reviews.json` | Screenshot, quote, name, role, source, date | Proof |
| `content/faq.md` | Questions and answers | Questions clients ask (the first five are shown) |

### Case studies

Every project on the site is one markdown file, the owner's products and client work alike. The file name is
the address: `content/case-studies/salesval.md` becomes `/work/salesval`.

The names are those of the hand-off in `knowledge/PORTFOLIO_HANDOFF.md`, version 1, one folder above this one.
That is how a project's own session sends its facts here. The front matter is YAML.

```md
---
title: SalesVal
slug: salesval
kind: Own product
types: [AI agents]
flow: [Message, Search listings, Check numbers, Reply or hand off]
one_line: At most 160 characters.
summary: One to three sentences.
role: Designed and built end to end.
year: 2026
links:
  - label: Live demo
    url: https://example.com/demo
stack: [Next.js, TypeScript]
stack_top: [Next.js, TypeScript]
system:
  - Vercel > Next.js web app
  - Supabase > Postgres | Sign-in
proof:
  - label: Unit tests
    value: The result
    date: December 26, 2026
cover: card.png
clip: clip.mp4
captions: clip.vtt
poster: poster.png
shots:
  - file: card.png
    show: What the screenshot shows
---

## The problem

## What I built

## Decisions

## What's next

## Proof
```

- `kind` is `Own product`, `Client work` or `Employment`. The label line shows "Own product" or the `client`.
- `one_line` is the page description in search results and link previews. Without it, the summary is used.
- `status_word` and `status` are left out for own products: the site shows no status labels. The code still reads them, and shows `status` in the row under the title.
- "What's next" lists in plain words what is still to be connected, tested or built.
- `types` is one or more of `AI agents`, `Document assistants`, `SaaS` and `Mobile`. These are the filters on `/work`. Any other type is shown in the label line and under "All" only. A filter with no project is not shown.
- `flow` is three to five steps. It is shown on the card, and larger under "How it works", which is added after "What I built".
- Each of the `links` is a button. The label `Live demo` shows "Open the live demo". An own product with no links shows "Demo on request" with a link to Contact.
- `proof` becomes a table under "Proof" when that section has no table of its own.
- `shots` lists the files in `public/work/<slug>/` with what each one shows, which is its alt text. A file that is missing or has no description is left out. `cover` must be one of them.
- With a `clip`, the video is at the top. Without one, or when the file is missing, the cover image is. The video never plays by itself.
- Files are in `public/work/<slug>/`, so the name is enough. An address that starts with `/` works too.
- "Proof" is shown last, also when the file has another section after it. The screenshots stand under it. A case study with no "Proof" shows them at the top.
- The Stack section is added from `stack`, before "What's next". `stack_top` names up to six of them for the cards and `/work`. Without it, the first six are used.
- Each `system` line is one row of the diagram under "How it works": the name of the layer, ` > `, then its parts with ` | ` between them.
- `clip_square`, `cv_bullets`, `spec`, `exported_at`, `commit`, `changes` and `questions` are read and never shown. This repository is public, so keep `commit`, `changes` and `questions` out of the file.
- A `kind`, `status_word` or link that is not allowed stops the build with a message that names the file.

For client work and employment there are four more lines: `period` (the months, shown in place of the year on the page),
`client` and `location` (the client's name is in the label line, and both are for the assistant), and `format: phone` when the screenshots are tall.
`keywords` adds search words for the assistant.

The list on `/work` is newest first, by the end of `period`. A project with only a `year` counts as still going on.
The cards on the home page are named in `lib/work.ts`: `homeProductSlugs` and `homeClientSlugs`.

**Amharic:** a file of the same name in `content/case-studies/am/` holds the text in Amharic: any of the lines above
that change, `shots` with their descriptions, `assistant` (the assistant's answer about the project) and the sections.
Without one the project is shown in English on the Amharic pages.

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
  { "image": "/reviews/social-media.png", "quote": "The words of the review.", "name": "Client name", "role": "Founder, Company", "source": "Upwork, 5.0", "date": "Jul 2026" }
]
```

`image` is a framed screenshot in `public/reviews/`, made from the originals in `assets/reviews/` by
`node scripts/frame-reviews.mjs`. The words are its alt text and what the assistant knows. Without an `image` the review is a card with its words, and one `**phrase**` may be marked.

### Questions clients ask

```md
## How long does a project take?

The answer, in one or two short paragraphs.

## The next question?

Its answer.
```

## Add a project

1. Put the screenshots in `public/work/<slug>/`.
2. Add `content/case-studies/<slug>.md`, in the format above.
3. Add a question about it to `scripts/eval-chat.ts` and run `npm run eval`.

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
