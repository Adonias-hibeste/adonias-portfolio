---
title: ApplyVue
slug: applyvue
kind: Own product
types: [SaaS, AI agents]
flow: [Job post, Read fields, Draft, Three checks, Sign]
summary: Takes a freelancer from a job post to a signed proposal, writing only what their real work supports. A web app and Telegram bot, with tests covering 99.9% of the lines in its money and deal code.
role: Designed and built end to end.
year: 2026
status: Live on Vercel, Render and Supabase. Email delivery and payments are pre-launch.
links:
  - label: Live demo
    url: https://applyvue.vercel.app/demo
stack: [Next.js, TypeScript, Tailwind, Tiptap, Supabase Postgres, pg-boss, grammY, OpenRouter, Zod, Playwright, pgTAP, k6, GitHub Actions]
stack_top: [Next.js, TypeScript, Supabase Postgres, OpenRouter, grammY, Playwright]
system:
  - Freelancer and client > Freelancer in the browser | Freelancer in Telegram | Client on a shared link
  - Apps > Next.js web app on Vercel | grammY bot on Render
  - Supabase > Postgres | Sign-in | Private file storage
  - "Background work on Render > pg-boss worker: reads posts, drafts, checks, makes PDFs"
  - Outside services > Models via OpenRouter
cover: /work/applyvue/card.png
clip: /work/applyvue/clip.mp4
captions: /work/applyvue/clip.vtt
poster: /work/applyvue/poster.png
shots:
  - file: card.png
    show: A proposal signed by the freelancer and the client, with the total beside it
  - file: cover.png
    show: A finished proposal in the editor
  - file: application.png
    show: A job post read into fields, with the fit score and the draft
  - file: client.png
    show: The client page where a proposal is reviewed and signed
  - file: tracker-phone.png
    show: The job tracker at phone width
---

## The problem

Writing a specific proposal for every job is slow. General chat assistants are fast, but they add experience you do not have and sound like a template. The reply is also only half the work. The quote, the contract, the signature and the deposit usually happen in other tools.

## What I built

I built one path from the job post to the signature. Paste a job post, a link or screenshots, and ApplyVue reads it into fields and scores it against your profile. It then writes a cover letter, a short message or a full proposal, using only facts you have confirmed. You pick one of 24 designs and send the client one link. The client reviews, ticks add-ons, comments and signs with a code sent to their email, without an account.

I left sending on other platforms to the user: ApplyVue never sends anything there for you.

## Decisions

**Every draft passes three checks before the user sees it.** The model may use only confirmed facts. Ordinary code then checks numbers, money, links and required codes. A second model call looks for claims the facts do not support. I added the code layer after a draft quoted a monthly rate nobody had given, and the review passed it.

**Code does the arithmetic, never the model.** The model proposes phases and hours. Code works out every amount in whole cents, and a checker compares totals and dates across the whole deal. A proposal with an error cannot be shared as a client link.

**A signature freezes the document.** I store the signed version with a fingerprint, and the database refuses any change to it afterwards. Both sides get the signed PDF.

## Status

### Live now

- The web app on Vercel, with Google sign-in and two-step sign-in
- The public demo page
- The Telegram bot on Render, with the database on Supabase

### Not yet

- Pre-launch, before its first paying customer. Email delivery and payments are not set up. The billing code has run only in automated tests and is not yet validated on the payment sandbox.
- Not yet validated on the current prompts: the live AI runs under Proof. The prompts have changed since December 10.
- Roadmap, not built yet: lead finding, invoices and payment processing.

## Proof

Unit tests, database tests and coverage measured on December 26, 2026; browser and load tests on December 24. All of them use test data.

| Check | Result |
|---|---|
| Unit tests | 715 passed |
| Database tests | 637 passed |
| Browser tests on the production build | 43 passed |
| Money and deal code covered by tests | 99.9% of lines |
| Load test on a local production build | 854 of 854 checks, 176 ms at the 95th percentile |

Live AI runs on fictional job posts, December 10: 130 of 145 fields read correctly, and 39 of 40 AI edit cases passed.
