---
title: EthioParts
slug: ethioparts
kind: Own product
types: [SaaS]
flow: [Sale at counter, Saved on device, Sent once, Stock and money updated]
summary: A shop system for auto spare-parts shops in Addis Ababa. Stock, counter sales, garage credit and owner control, in Amharic and English, that keeps selling when the internet stops.
role: Solo build. Product, design, code, tests and deployment.
year: 2026
status: Working first version with sample data. Demo on request.
demo:
stack: [Next.js, TypeScript, Tailwind, PostgreSQL, Drizzle, service worker, Vitest, Playwright, Vercel, Neon, GitHub Actions]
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

A system for the counter computer and for phones, in Amharic first, with English. Staff sell, take payments and count stock. Garages buy on credit with a limit. The owner sees the day's sales, real monthly earnings, debts to suppliers, and where stock or cash went missing.

Each shop's data is kept apart from every other shop's.

## Decisions

**A sale made offline is saved exactly once.** Counter pages keep working without internet. Each sale gets its own id on the device, so sending it twice still saves it once. The cost: an offline sale can pass a garage's credit limit. The owner gets an alert, because the goods have already left the shop.

**Stock and money are records that can only be added to.** Amounts are whole santim. The database refuses to change an old row, so a correction is a new row that everyone can see. A sale updates stock, money and credit together or not at all.

**The database keeps shops apart, not the pages.** Every request for a shop's data runs under a limited database user that can see one shop. A forgotten filter in the code cannot leak another shop's data. Sign-in and the seller's own console run outside this user.

## Proof

Measured on 25 December 2026 against the hosted copy. The unit tests were run again on 26 December on a local database, after one test was added.

| Check | Result |
|---|---|
| Unit tests, hosted database | 114 of 114 passed |
| Unit tests, 26 December, local database | 115 of 115 passed |
| Browser tests | 62 of 62 passed |
| Sign-in page fetched from Addis Ababa | 1.3 s first request, then 0.4 to 0.5 s |

Before hosting, 47 screens were checked in both languages, two sizes and two themes. An engineering review on 22 December listed 20 weak points. 15 are fixed fully or in part, and the rest are written down as known issues.

## Status

- **Works today:** the full app with sample data on free hosting.
- **Simulated:** Telegram alerts. There is no connection to telebirr or a bank. Staff record the transaction number and the owner checks it.
- **Never tried:** a real Android phone, a real label printer or a real scanner.
- **Still to do:** a full review of the Amharic text.
- **Users:** no shop uses it yet.
