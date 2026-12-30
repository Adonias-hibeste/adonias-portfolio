---
title: SalesVal
slug: salesval
kind: Own product
types: [AI agents]
flow: [Message, Search listings, Check numbers, Reply or hand off]
summary: Answers property buyers in seconds, in English or Arabic, then qualifies them, books viewings and passes hot leads to a team inbox. An AI sales assistant built for WhatsApp, with 73 of 76 test conversations passed (96.1%).
role: Designed and built end to end.
year: 2026
status: Live on Vercel, Render and Supabase. WhatsApp runs in simulator mode pending Meta business verification.
links:
  - label: Live demo
    url: https://leaddesk-pi.vercel.app/demo
stack: [Next.js, TypeScript, Tailwind, Fastify, pg-boss, Supabase Postgres, pgvector, Claude Haiku via OpenRouter, Voyage embeddings, WhatsApp Cloud API, Google Calendar, Playwright, GitHub Actions]
stack_top: [Next.js, TypeScript, Fastify, Supabase Postgres, pgvector, Claude Haiku]
system:
  - Buyers and team > Buyer in WhatsApp or the demo chat | Agency team in the shared inbox
  - Vercel > Next.js web app
  - Render > Fastify API | pg-boss worker | AI agent with tools and a price check
  - Supabase > Postgres with a workspace for each agency | pgvector search | Sign-in
  - Outside services > Claude Haiku via OpenRouter | Voyage embeddings | Google Calendar
cover: /work/salesval/card.png
clip: /work/salesval/clip.mp4
captions: /work/salesval/clip.vtt
poster: /work/salesval/poster.png
shots:
  - file: card.png
    show: A buyer asks for an apartment in the chat, and the assistant answers with a listing, its price and its details
  - file: cover.png
    show: The public demo chat, with a buyer question and a reply that quotes a sample listing
  - file: inbox.png
    show: The team inbox with one conversation open and the AI briefing visible
  - file: pipeline.png
    show: The lead pipeline board with sample leads
  - file: quality.png
    show: The AI quality and cost page
---

## The problem

A property buyer who messages an agency at night usually waits until morning for an answer. By then they may have written to another agency. Agencies also lose time on buyers who are not ready, while serious ones wait in the same queue.

## What I built

I built an assistant that answers the buyer in seconds, in English or Arabic. It searches the agency's own listings, can send listing photos, asks about budget, area, timing and financing, and books a viewing in the agent's calendar. When a buyer asks for a person, negotiates or complains, it stops and hands the chat to the team with a short briefing.

I designed the team's side as one shared inbox with a pipeline board, bookings, listings and analytics. Each agency has its own workspace, kept apart in the database.

## Decisions

**Every price must come from a lookup.** I check every price or amount in a reply against what the tools returned. If it is not there, the reply is held back and the chat goes to a person. The trade-off: some chats reach a person that the assistant could have handled.

**Written rules, not the model, catch the clear cases for a person.** Requests for a person, negotiation and complaints are caught in both languages before the model sees the message. The model can still hand over when it is unsure. The trade-off: each new language needs its own rules.

**I test against the real model.** 76 test conversations cover search, Arabic, handoff, off-topic questions and attempts to trick the assistant. A full run costs about 2.6 US cents, so I can run it often.

## Status

### Live now

- The demo chat in English and Arabic, on Vercel, Render and Supabase, with sample data. The first reply can take up to a minute while the server wakes up.
- Team sign-in, inbox, pipeline and bookings
- Listings and analytics

### Not yet

- WhatsApp delivery runs in simulator mode pending Meta business verification.
- Built, and not shown in the public demo: calendar booking and listing photos. Lead sync is not yet validated on live Google Sheets and HubSpot accounts.
- Roadmap, not built yet: Amharic, and error monitoring.

## Proof

Unit tests measured on December 26, 2026, the rest on December 24, 2026.

| Check | Result |
|---|---|
| Unit tests | 163 passed |
| Tests that one agency cannot read another's data | 32 passed |
| Database integration tests | 104 passed |
| Browser tests on the production build | 25 passed |
| AI test conversations | 73 of 76 passed (96.1%) |

The three conversations that fail are one long rambling message, one name given on its own, and one mortgage question. I also tested calendar booking with a real Google Calendar in November.
