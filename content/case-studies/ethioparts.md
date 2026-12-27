---
title: EthioParts
slug: ethioparts
kind: Own product
types: [SaaS]
flow: [Sale at counter, Saved on device, Sent once, Stock and money updated]
summary: Keeps an auto spare-parts shop selling when the internet stops, and saves every offline sale exactly once. Stock, counter sales, garage credit and owner control for shops in Addis Ababa, in Amharic and English, with 115 unit tests and 62 browser tests passed.
role: Designed and built end to end.
year: 2026
status: Pre-launch. Deployed with sample data on Vercel and Neon, demo on request.
demo:
stack: [Next.js, TypeScript, Tailwind, PostgreSQL, Drizzle, service worker, Vitest, Playwright, Vercel, Neon, GitHub Actions]
highlights: [Next.js, TypeScript, PostgreSQL, Drizzle, service worker, Playwright]
system: Shop > Staff at the counter | Owner on a phone
system: On the device > Counter pages kept by the service worker | Offline sales waiting to be sent
system: Vercel > Next.js app: checks the person, the role and the input
system: Neon > PostgreSQL with each shop kept apart | Stock and money records that can only be added to
cover: /work/ethioparts/cover.png
clip:
shots:
  - file: cover.png
    show: The owner's first page in English, with the day's sales and what needs attention
  - file: counter-am.png
    show: A counter sale in Amharic
  - file: count.png
    show: Today's parts to count
---

## The problem

A spare-parts shop sells many different parts, gives credit to garages, and sets prices that move with the dollar. The owner needs to know what was sold, what is missing and who handled it. The internet connection in the shop cannot be relied on.

## What I built

I built one system for the counter computer and for phones, in Amharic first, with English. Staff sell, take payments and count stock. Garages buy on credit with a limit. The owner sees the day's sales, real monthly earnings, debts to suppliers, and where stock or cash went missing.

Each shop's data is kept apart from every other shop's.

## Decisions

**A sale made offline is saved exactly once.** I kept the counter pages working without internet and gave each sale its own id on the device, so sending it twice still saves it once. The trade-off: an offline sale can pass a garage's credit limit. The owner gets an alert, because the goods have already left the shop.

**Stock and money are records that can only be added to.** Amounts are whole santim. The database refuses to change an old row, so a correction is a new row that everyone can see. A sale updates stock, money and credit together or not at all.

**The database keeps shops apart, not the pages.** Every request for a shop's data runs under a limited database user that can see one shop, so a forgotten filter in the code cannot leak another shop's data. Sign-in and the seller's own console run outside this user.

## Status

### Live now

- The full app on Vercel and Neon, with sample data, shown on request
- Counter sales, stock, garage credit and the owner's pages, in Amharic and English
- Offline sales at the counter

### Not yet

- Pre-launch, before its first shop. Not yet validated on a physical Android phone, a label printer or a scanner.
- Telegram alerts run in simulator mode pending a bot token. Staff record payments by transaction number and the owner checks them, with no connection to telebirr or a bank.
- Roadmap: a full review of the Amharic text, and the remaining points of the engineering review, which are written down as known issues.

## Proof

Measured on December 25, 2026 against the hosted copy. The unit tests were run again on December 26 on a local database, after one test was added.

| Check | Result |
|---|---|
| Unit tests, hosted database | 114 of 114 passed |
| Unit tests, December 26, local database | 115 of 115 passed |
| Browser tests | 62 of 62 passed |
| Sign-in page fetched from Addis Ababa | 1.3 s first request, then 0.4 to 0.5 s |

Before hosting, 47 screens were checked in both languages, two sizes and two themes. An engineering review on December 22 listed 20 weak points, and 15 are fixed fully or in part.
