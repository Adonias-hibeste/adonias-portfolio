---
spec: 1
title: EthioParts
slug: ethioparts
kind: Own product
types: [SaaS]
year: 2026
role: Designed, built, tested and deployed end to end.
one_line: "Shop system for auto spare-parts shops: stock, counter sales and garage credit, in Amharic and English. It keeps selling when the internet stops."
summary: Keeps an auto spare-parts shop selling when the internet stops, and saves every offline sale exactly once. Stock, counter sales, garage credit and the day's cash in one place for shops in Addis Ababa, in Amharic and English, with 123 unit tests and 66 browser tests passed.
status_word: Pre-launch
status: Pre-launch. A working version with sample data, shown as a film. Telegram alerts run in simulator mode pending a bot token.
flow: [Find the part, Sell at the counter, Save on the device if offline, Send it once, Update stock and money]
stack_top: [Next.js, TypeScript, PostgreSQL, Drizzle, Tailwind CSS, Playwright]
stack: [Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Drizzle, Service worker, Vitest, Playwright, GitHub Actions, Vercel, Neon]
system:
  - Shop > Staff at the counter | Owner on a phone
  - On the device > Counter pages kept by the service worker | Offline sales waiting to be sent
  - "Vercel > Next.js app: checks the person, the role and the input"
  - Neon > PostgreSQL with each shop kept apart | Stock and money records that can only be added to
cv_bullets:
  - Keeps a shop's counter selling without internet and saves each offline sale exactly once (tested in Chrome, not yet on a physical phone).
  - Updates stock, money and garage credit together in one database transaction, with records that can only be added to (sample data).
  - Shows the owner each person's sales, low stock and cash differences, in Amharic and English (pre-launch).
proof:
  - label: Unit tests
    value: 123 of 123 passed
    date: December 30, 2026
  - label: Browser tests, online and offline
    value: 66 of 66 passed
    date: December 30, 2026
  - label: Tests that the closed demo copy lets no visitor in
    value: 9 of 9 passed
    date: December 30, 2026
  - label: Screen texts, each in English and Amharic
    value: 1,244
    date: December 30, 2026
cover: card.png
clip: clip.mp4
clip_square: clip-square.mp4
captions: clip.vtt
poster: poster.png
shots:
  - file: card.png
    show: A search for a spark plug at the counter, with the shelf, the stock and the price of each match, on sample data
  - file: cover.png
    show: The owner's card "Who sold", with each person's sales of the day, on sample data
  - file: counter-am.png
    show: The counter in Amharic, after one tap on the language switch, on sample data
  - file: offline-saved.png
    show: A sale made with no internet, saved on the device, on sample data
links:
  - label: Product page
    url: https://ethioparts.vercel.app/welcome
exported_at: 2026-12-30
---

## The problem

A spare-parts shop sells many different parts, gives credit to garages, and sets prices that move with the dollar. The owner needs to know what was sold, what is missing and who handled it. The internet connection in the shop cannot be relied on.

## What I built

I built one system for the counter computer and for phones, in Amharic and English. Staff find a part, sell it, take the payment and count stock. Garages buy on credit with a limit. The owner sees the day's sales, who sold what, what is running low, what is owed to suppliers, and where stock or cash went missing.

Each shop's data is kept apart from every other shop's.

## Decisions

**A sale made offline is saved exactly once.** I kept the counter working without internet and gave each sale its own id on the device, so sending it twice still saves it once. The trade-off: an offline sale can pass a garage's credit limit. The owner gets an alert in the app, because the goods have already left the shop.

**Stock and money are records that can only be added to.** The database refuses to change an old row, so a correction is a new row that everyone can see. A sale updates stock, money and credit together or not at all.

**The database keeps shops apart, not the pages.** Every request for a shop's data runs under a limited database user that can see one shop, so a forgotten filter in the code cannot leak another shop's data. Sign-in and the seller's own console run outside this user.

## Status

### Works today

- The shop system with sample data: stock, counter sales, garage credit and the owner's pages, in Amharic and English
- Counter sales with no internet, tested in Chrome
- The film on this page shows it running. The hosted copy is closed, with no public demo and no sample logins.

### Not yet

- Pre-launch, before its first shop. Not yet validated on a physical Android phone, a label printer or a scanner, and the label reader is not yet validated on printed labels.
- Telegram alerts run in simulator mode pending a bot token, and no real message has been sent. There is no connection to telebirr or a bank: staff write down the transaction number and the owner checks it.
- Roadmap: a review of the Amharic text.

## Proof

Measured on December 30, 2026, on my own computer, with sample data.

| Check | Result |
|---|---|
| Unit tests | 123 of 123 passed |
| Browser tests, online and offline | 66 of 66 passed |
| Tests that the closed demo copy lets no visitor in | 9 of 9 passed |
| Screen texts, each in English and Amharic | 1,244 |

The product scenes in the film are recordings of the real product with sample data. The opening scenes are drawn and marked "Illustration".
