---
spec: 1
title: ApplyVue
slug: applyvue
kind: Own product
types: [SaaS, AI agents]
year: 2026
role: Designed, built, tested and deployed end to end.
one_line: Takes a freelancer from a job post to a signed proposal, writing only what their real work supports.
summary: Takes a freelancer from a job post to a signed proposal, writing only what their real work supports. The client reviews and signs on one page, without an account. A web app and Telegram bot, with tests covering 99.9% of the lines in its money and deal code.
status_word: Pre-launch
status: Pre-launch. The web app and Telegram bot run on Vercel, by invitation. Email delivery and payments are not set up yet.
flow: [Job post, Read fields, Draft, Three checks, Sign]
stack_top: [Next.js, TypeScript, Supabase Postgres, Claude API, Tailwind CSS, Playwright]
stack: [Next.js, React, TypeScript, Tailwind CSS, Tiptap, Supabase Postgres, Claude API (Anthropic), grammY, Zod, Vitest, Playwright, pgTAP, k6, GitHub Actions, Vercel]
system:
  - Freelancer and client > Freelancer in the browser | Freelancer in Telegram | Client on a shared link
  - "Vercel > Next.js web app | grammY bot | Background work: reads posts, drafts, checks, makes PDFs"
  - Supabase > Postgres, which calls the app when a job is waiting | Sign-in | Private file storage
  - Outside services > Claude through Anthropic's API
cv_bullets:
  - Turns a job post into a proposal, using only confirmed facts and three checks on every draft (tested on made-up posts).
  - Calculates every price in code, never in the AI model, and blocks sharing a proposal with inconsistent totals (pre-launch).
  - Lets clients review and sign on one page, then freezes the signed version in the database (signing-code emails pre-launch).
proof:
  - label: Unit tests
    value: 807 passed
    date: December 30, 2026
  - label: Database tests
    value: 683 passed
    date: December 30, 2026
  - label: Browser tests on the production build
    value: 61 passed
    date: December 30, 2026
  - label: Money and deal code covered by tests
    value: 99.9% of lines
    date: December 30, 2026
  - label: Load test on a local production build
    value: 980 of 980 checks, 23 ms at the 95th percentile
    date: December 30, 2026
  - label: Job details read correctly by Claude
    value: 139 of 145
    date: December 30, 2026
  - label: AI edits by Claude that passed every check
    value: 38 of 40, first words in 0.7 s (median)
    date: December 30, 2026
  - label: Changes to a deal applied correctly by Claude
    value: 19 of 20
    date: December 30, 2026
cover: card.png
clip: clip.mp4
clip_square: clip-square.mp4
captions: clip.vtt
poster: poster.png
shots:
  - file: card.png
    show: The first page of a finished proposal
  - file: shot-1-fields.png
    show: A job post read into fields
  - file: shot-2-proposal.png
    show: A finished proposal on the client page
  - file: shot-3-signed.png
    show: The client page after the client has signed
links:
  - label: Website
    url: https://applyvue.vercel.app
exported_at: 2026-12-30
---

The numbers in the film were measured on December 29, 2026, with an earlier AI model. The current ones are under Proof.

## The problem

Writing a specific proposal for every job is slow. General chat assistants are fast, but they add experience you do not have and sound like a template. The reply is also only half the work. The quote, the contract, the signature and the deposit usually happen in other tools.

## What I built

I built one path from the job post to the signature. Paste a job post, a link or screenshots, and ApplyVue reads it into fields and scores it against your profile. It then writes a cover letter, a short message or a full proposal, using only facts you have confirmed. You pick one of 24 designs and send the client one link. The client reviews, ticks add-ons, comments and signs with a code sent to their email, without an account. I store the signed version with a fingerprint, and the database refuses any change to it afterwards.

I left sending on other platforms to the user: ApplyVue never sends anything there for you.

The AI features run on Claude, through Anthropic's API. Anthropic receives only what a task needs, such as a job post, the profile facts used for a draft, or the text being edited. Payment instructions are never sent to it. Anthropic does not train its models on this data. It deletes the data within 30 days, or later where the law or its usage policy requires it.

## Decisions

**Every draft passes three checks before the user sees it.** The model may use only confirmed facts. Ordinary code then checks numbers, money, links and required codes. A second model call looks for claims the facts do not support. I added the code layer after a draft quoted a monthly rate nobody had given, and the review passed it.

**Code does the arithmetic, never the model.** The model proposes phases and hours. Code works out every amount in whole cents, and a checker compares totals and dates across the whole deal. A proposal with an error cannot be shared as a client link.

**Background work starts only when there is work.** I moved the Telegram bot and the background jobs from an always-on server to Vercel. The database calls the app when a job is waiting and checks for missed work every five minutes. The trade-off is a five-minute limit on each run, so a draft that is cut off is marked failed and runs again only when the user asks.

## Status

### Live now

- The web app on Vercel, by invitation, with Google and two-step sign-in. There is no public demo; the film shows the app running.
- The Telegram bot and the background work, on Vercel since December 30, 2026. The bot is connected and answers, and the background calls get through.

### Not yet

- Not yet validated on the live site since the move: reading a post, drafting and signed PDFs. All three passed in local tests.
- Pre-launch: email delivery and payments are not set up, so clients cannot receive signing codes on the live site. The billing code has run only in automated tests.
- Pre-launch, before its first paying customer. Roadmap, not built yet: lead finding, invoices and payment processing.

## Proof

Measured on December 30, 2026, on a development machine, with made-up data.

| Check | Result |
|---|---|
| Unit tests | 807 passed |
| Database tests | 683 passed |
| Browser tests on the production build | 61 passed |
| Money and deal code covered by tests | 99.9% of lines |
| Load test on a local production build | 980 of 980 checks, 23 ms at the 95th percentile |
| Job details read correctly by Claude | 139 of 145 |
| AI edits by Claude that passed every check | 38 of 40, first words in 0.7 s (median) |
| Changes to a deal applied correctly by Claude | 19 of 20 |
