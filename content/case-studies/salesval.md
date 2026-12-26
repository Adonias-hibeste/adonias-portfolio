---
title: SalesVal
slug: salesval
kind: Own product
types: [AI agents]
flow: [Message, Search listings, Check numbers, Reply or hand off]
summary: An AI sales assistant that answers property buyers on WhatsApp in English or Arabic, qualifies them, books viewings and passes hot leads to a team inbox.
role: Solo build. Product, design, code, tests and deployment.
year: 2026
status: Working first version on free hosting. The public demo runs in simulator mode.
demo: https://leaddesk-pi.vercel.app/demo
stack: [Next.js, TypeScript, Tailwind, Fastify, pg-boss, Supabase Postgres, pgvector, Claude Haiku via OpenRouter, Voyage embeddings, WhatsApp Cloud API, Google Calendar, Playwright, GitHub Actions]
cover: /work/salesval/cover.png
clip: /work/salesval/clip.mp4
captions: /work/salesval/clip.vtt
poster: /work/salesval/poster.png
shots:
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

SalesVal answers the buyer in seconds, in English or Arabic. It searches the agency's own listings, can send listing photos, asks about budget, area, timing and financing, and books a viewing in the agent's calendar. When a buyer asks for a person, negotiates or complains, it stops and hands the chat to the team with a short briefing.

The team works in a shared inbox with a pipeline board, bookings, listings and analytics. Each agency has its own workspace, kept apart in the database.

## Decisions

**The assistant never states a price it did not look up.** Every price or amount in a reply is checked against what the tools returned. If it is not there, the reply is held back and the chat goes to a human. The cost: some chats reach a person that the assistant could have handled.

**Rules, not the model, catch the clear cases for a human.** Requests for a person, negotiation and complaints are caught by written rules in both languages before the model sees the message. The model can still hand over when it is unsure. The cost: each new language needs its own rules.

**76 test conversations check the assistant against the real model.** They cover search, Arabic, handoff, off-topic questions and attempts to trick the assistant. A full run costs about 2.6 US cents, so I can run it often.

## Proof

Unit tests run on 26 December 2026, the rest on 24 December 2026.

| Check | Result |
|---|---|
| Unit tests | 163 passed |
| Tests that one agency cannot read another's data | 32 passed |
| Database integration tests | 104 passed |
| Browser tests on the production build | 25 passed |
| AI test conversations | 73 of 76 passed (96.1%) |

The three failing conversations are known: one long rambling message, one name given on its own, and one mortgage question.

## Status

- **Works today:** the public demo chat, team sign-in, inbox, pipeline, bookings, listings and analytics. On free hosting the first reply can take up to a minute.
- **Simulated:** WhatsApp delivery. Meta business verification is still pending, so the demo uses a built-in simulator. All demo data is made up.
- **Not connected in the public demo:** calendar booking. It was tested with a real Google Calendar in November.
- **Built, not shown in the demo:** listing photos. The sample listings have none.
- **Built, not proven live:** lead sync to Google Sheets and HubSpot.
- **Not built yet:** Amharic, and error monitoring.
