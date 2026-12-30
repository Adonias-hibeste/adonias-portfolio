---
spec: 1
title: SalesVal
slug: salesval
kind: Own product
types: [AI agents]
year: 2026
role: Designed, built, tested and deployed end to end.
one_line: AI sales assistant built for WhatsApp. Answers property buyers in English, Arabic and Amharic, qualifies them, books viewings and briefs the team.
summary: Answers property buyers in seconds from an agency's own listings, in English, Arabic or Amharic, then qualifies them, books viewings and hands the chat to the team with a short briefing. An AI sales assistant built for WhatsApp, with 83 of 83 test conversations passed.
status_word: Simulator mode
status: Simulator mode pending Meta business verification. The web app on Vercel is live and shows the product film.
flow: [Buyer message, Search listings, Check every number, Reply or book a viewing, Hand off to the team]
stack_top: [Next.js, TypeScript, Supabase Postgres, Claude Haiku, WhatsApp Cloud API, Playwright]
stack: [Next.js, React, TypeScript, Tailwind, TanStack Query, Fastify, pg-boss, Supabase Postgres, pgvector, Supabase Auth, Claude Haiku via OpenRouter, Voyage embeddings, WhatsApp Cloud API, Google Calendar API, Vitest, Playwright, GitHub Actions, Vercel, Render, Remotion, Kokoro TTS]
system:
  - Buyers and team > Buyer in the WhatsApp chat | Agency team in the shared inbox
  - Vercel > Next.js web app
  - Render > Fastify API | pg-boss worker | AI agent with tools and a number check
  - Supabase > Postgres with a workspace for each agency | pgvector search | Sign-in
  - Outside services > Claude Haiku via OpenRouter | Voyage embeddings | Google Calendar
cv_bullets:
  - Answers property buyers in English, Arabic and Amharic from an agency's own listings, with photos and prices (WhatsApp in simulator mode).
  - Checks every number in a reply against what its tools returned, and hands unclear chats to the team with a briefing.
  - Gives the team a shared inbox, pipeline, bookings and analytics, guarded by 343 automated tests and 83 of 83 AI test chats.
proof:
  - label: Automated tests (unit, database security, database integration, browser)
    value: 343 passed
    date: December 30, 2026
  - label: Scripted AI buyer chats
    value: 83 of 83 passed
    date: December 30, 2026
  - label: Amharic buyer chats
    value: 7 of 7 passed
    date: December 30, 2026
  - label: Questions it must not guess, handed to a person or declined
    value: 8 of 8
    date: December 30, 2026
  - label: Cost of one full AI test run
    value: US$0.027
    date: December 30, 2026
cover: card.png
clip: clip.mp4
clip_square: clip-square.mp4
captions: clip.vtt
poster: poster.png
shots:
  - file: card.png
    show: The same buyer question answered in English, Arabic and Amharic
  - file: three-languages.png
    show: The same buyer question answered in English, Arabic and Amharic, each reply quoting the same sample listing
  - file: lead-profile.png
    show: The chat next to the lead profile the assistant filled in, with budget, area, timing and financing
  - file: handover-summary.png
    show: The briefing the team sees when a buyer asks for a person
  - file: mortgage-handover.png
    show: A mortgage approval question that the assistant does not guess and hands to a person
links:
  - label: Product film
    url: https://leaddesk-pi.vercel.app/demo
exported_at: 2026-12-30
---

The numbers in the film were measured on December 29, 2026. The current ones are under Proof.

## The problem

A property buyer who messages an agency at night usually waits until morning for an answer. By then they may have written to another agency. Agencies also spend time on buyers who are not ready, while serious buyers wait in the same queue.

## What I built

I built an assistant that answers buyers in seconds, in English, Arabic or Amharic. It searches the agency's own listings, sends photos and prices, asks about budget, area, timing and financing, and books a viewing in the agent's calendar. When a buyer asks for a person, negotiates, complains or asks something it must not guess, such as mortgage approval, legal or visa questions, it stops and hands the chat to the team with a short briefing.

I designed the team's side as one shared inbox with a pipeline board, bookings, listings and analytics. Each agency has its own workspace, kept apart in the database by row-level security.

## Decisions

**The assistant never states a number it did not look up.** I check every price or figure in a reply against what the tools returned, including "million" and "thousand" written in Arabic and Amharic. If a number is not there, the chat goes to a person. The trade-off: some chats reach a person that the assistant could have handled.

**Written rules decide the clear cases for a person, not the model.** Requests for a person, negotiation and complaints are caught by rules in all three languages. The trade-off: each new language needs its own rules and its own test chats.

**The reply language follows the buyer's script.** Ethiopic script gets Amharic, Arabic script gets Arabic, everything else gets English. One shared language list types every fixed message, so a missing translation fails the build.

## Status

### Live now

- The web app on Vercel. Its public page plays a 70-second film of the real product, and I give private walkthroughs by email. Sign-up is closed.
- Google Calendar booking, tested end to end on November 27, 2026. Sample workspaces book into a built-in calendar.

### Not yet

- WhatsApp runs in simulator mode pending Meta business verification. A test number is connected and Meta accepts the sends, but nothing is delivered while the business account is restricted. Incoming webhooks are not yet validated live.
- The API and AI worker on Render have been suspended since December 27, 2026 (bandwidth limit), so the public site has no live chat.
- Not yet validated: the Amharic replies and sample answers by a native speaker, and lead sync on live Google Sheets and HubSpot accounts. Roadmap: error monitoring.

## Proof

Measured on December 30, 2026, on the local stack with sample data.

| Check | Result |
|---|---|
| Unit tests | 180 passed |
| Tests that one agency cannot read another's data | 32 passed |
| Database integration tests | 106 passed |
| Browser tests on the production build | 25 passed |
| Scripted AI buyer chats | 83 of 83 passed |
| Of these: Amharic | 7 of 7 |
| Of these: Arabic | 8 of 8 |
| Of these: questions it must not guess | 8 of 8 |

The scripted chats guard every change to the assistant. They cover search, qualification, Arabic, Amharic, handoff, questions it must not guess and attempts to trick it. A full run costs about 3 US cents, so I can run it often.

Every listing, buyer and agent in the film and the pictures is made up. The listing photos are Unsplash photos, labeled as illustrative.
