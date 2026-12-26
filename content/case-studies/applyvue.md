---
title: Applyvue
slug: applyvue
kind: Own product
types: [SaaS, AI agents]
flow: [Job post, Read fields, Draft, Three checks, Sign]
summary: A web app and Telegram bot that take a freelancer from a job post to a signed proposal, writing only what their real work supports.
role: Solo build. Product, design, code, tests and deployment.
year: 2026
status: Working first version on free hosting. No paying users yet.
demo: https://applyvue.vercel.app/demo
stack: [Next.js, TypeScript, Tailwind, Tiptap, Supabase Postgres, pg-boss, grammY, OpenRouter, Zod, Playwright, pgTAP, k6, GitHub Actions]
cover: /work/applyvue/cover.png
clip: /work/applyvue/clip.mp4
captions: /work/applyvue/clip.vtt
poster: /work/applyvue/poster.png
shots:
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

Writing a specific proposal for every job is slow. General chat assistants are fast, but they add experience you do not have and sound like a template. And the reply is only half the work. The quote, the contract, the signature and the deposit usually happen in other tools.

## What I built

Paste a job post, a link or screenshots. Applyvue reads it into fields and scores it against your profile. It then writes a cover letter, a short message or a full proposal, using only facts you have confirmed. You pick one of 24 designs and send the client one link. The client reviews, ticks add-ons, comments and signs with a code sent to their email. No account needed.

It never sends anything for you on another platform.

## Decisions

**A draft must pass three checks before I see it.** The model may use only confirmed facts. Ordinary code then checks numbers, money, links and required codes. A second model call looks for claims the facts do not support. I added the code layer after a draft quoted a monthly rate nobody had given, and the review passed it.

**The model never does arithmetic.** It proposes phases and hours. Code works out every amount in whole cents, and a checker compares totals and dates across the whole deal. A proposal with an error cannot be shared as a client link.

**A signature freezes the document.** The signed version is stored with a fingerprint, and the database refuses any change to it afterwards. Both sides get the signed PDF.

## Proof

Unit tests, database tests and coverage measured on 26 December 2026; browser and load tests on 24 December.

| Check | Result |
|---|---|
| Unit tests | 715 passed |
| Database tests | 637 passed |
| Browser tests on the production build | 43 passed, one after its reference screenshot was updated |
| Money and deal code covered by tests | 99.9% of lines |
| Load test on a local production build | 854 of 854 checks, 176 ms at the 95th percentile |

Live AI runs on made-up job posts, 10 December: 130 of 145 fields read correctly, and 39 of 40 AI edit cases passed. Prompts have changed since, and I have not repeated these runs.

## Status

- **Works today:** the web app with Google sign-in, two-step sign-in and a demo page, and the Telegram bot.
- **Not set up yet:** email delivery and payments. The billing code has only run in automated tests; the payment sandbox is not connected.
- **Not built:** lead finding, invoices and payment processing.
- **Users:** none paying. Every number above comes from test data.
