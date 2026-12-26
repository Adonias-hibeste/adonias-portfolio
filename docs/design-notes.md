# Design notes

Working notes for the Clear Paper redesign (version 2 of `PORTFOLIO_DESIGN_SPEC.md`).
This file records what was measured before the rebuild and what was checked after it.

## How the measurements were taken

Each page was opened in headless Chrome at 1440 x 900 and 390 x 844 and screenshotted.
Type sizes, weights, line heights, colours and widths were read from computed styles.
The screenshots were used for study only and are not kept in the repository.
Nothing was copied from the reference sites: no layout pixel for pixel, text, image, mark or code.

## The branch before this rebuild (version 1, "Quiet Paper")

| What | Before | Version 2 asks for |
|---|---|---|
| Colours | Seven tokens, no white, no ink band | Eleven tokens: white cards, one ink band |
| Type sizes in use | 14, 17, 18 px, and 44 to 48 px for the opening and titles | Seven roles, with section headings of 24 to 32 px |
| Header | Not sticky, text links only, wraps on small screens | Sticky, a "Get in touch" button, a menu button on mobile |
| Opening | Three sentences and a row of text links | Headline, lead, two buttons, photo on the right |
| Work | Plain rows divided by lines | Project cards and one featured card |
| Assistant | On its own page, `/ask` | On the home page, third from the top |
| Buttons | One filled ink button on the page | Primary in cobalt, secondary in white, small ink button in the header |
| `/work` | Redirected to the home page | A page listing every project, with filters |

## Reference sites

### martinkogut.de/en (the main model)
- Page `rgb(247,248,250)`, text `rgb(23,26,32)`. Content is 976 px wide at 1440, with 24 px side padding at 390.
- Header: sticky, 14 px links, name on the left.
- Opening: two columns. Headline 56 px, weight 600, line height 1.03, tracking -0.03em, 608 px wide.
  Lead 22 px, weight 400, line height 1.45. Two buttons below: one filled, one outlined.
  The photo is 600 px wide and close to square, and it runs to the right edge of the window.
  At 390 the headline is 32 px and the photo sits under the text at full width.
- Facts strip: a full-width band directly under the opening, three columns, label above and value below.
- "Ask this site": second section, heading 43 px, one sentence, then a panel with three suggested
  questions, the input, and one line saying where the input is sent.
- Section headings: 43 px at 1440, 28 px at 390, weight 600, line height 1.1.
- "How I can help": heading in a left column 293 px wide, list in a right column. Item names 16 px weight 600, text 14 px.
- Project cards: name 16 px weight 600, result text 14 px.
- Not followed: the green band and green accent, the dark terminal-style assistant panel, uppercase
  monospace labels, the monospace name, 12 px text, and its three running animations.

### andrejgajdos.com/projects
- One repeated row for every project. At 1440 the image is 570 x 428 on the left and the text starts
  at 768 px and is 522 px wide. Project name 24 px, text 18 px with line height 1.33.
- Rows are about 480 to 580 px apart. At 390 the image is full width with the text under it.
- A confidential project keeps its place in the list with the name masked.
- Not followed: 4:3 images (the spec asks for 16:10), uppercase navigation, grey body text at 14 px.

### yashsoni.dev
- Studied for proof only, as the spec says: reviews that name their source, and own products marked live.
- Its dark page, 16 to 18 running animations and decorated headline are not followed.

### samuelkraft.com
- One 598 px column, every text element 14 px, hierarchy from colour only, generous space between sections.
- Taken from it: restraint. One accent, no decoration, space doing the work of dividers.

## What the measurements mean for this build

| Decision | Source |
|---|---|
| Opening is text left, photo right, with the two buttons under the lead | Martin Kogut |
| Facts strip sits directly under the opening as a full-width band | Martin Kogut |
| The assistant is the first section after the facts strip, with three suggested questions | Martin Kogut |
| "How I can help" has its heading in a narrow left column and the list on the right | Martin Kogut |
| `/work` is one repeated row: image left, text right, text under the image on phones | Andrej Gajdos |
| Reviews name their source and date | Yash Soni |
| Sizes, colours, spacing and radius all come from sections 4 to 6 of the spec, not from these sites | spec |

## Choices made where the spec left room

- Client work uses the text and screenshots already on the site, as the owner chose. Those cards have
  no result number and no flow line, because that information does not exist yet.
- The home page shows one client card for each client. All six client projects are listed on `/work`.
- A filter chip on `/work` is shown only when at least one project is behind it.
- Sefere Web Portal and Sefere Theme Studio are web apps that fit none of the four filters, so they show under "All" only.
- Phone screenshots are shown three side by side in a 16:10 well, so the list keeps one image shape.
- Until there is a product case study, the "All work" link sits under Client work.
- The "Ask" button in the assistant is a secondary button, so only one primary button is on a screen.
- The assistant panel and the text input use the 8 px radius.
- The availability dot is cobalt on the ink band, as the spec lists. Its contrast there is 2.3 : 1.
  The word "Now" beside it carries the meaning.
- Opening text, the service lines and the three About paragraphs are drafts that the owner must approve.

## Checks after the rebuild

Run on the production build, served locally, on 26 December 2026.
Pages: `/`, `/work`, the six `/work/<slug>` pages and the 404 page.

### Screenshots
Every page was captured at 320, 390, 768 and 1440 px and compared with the spec.
The sections that need content files were checked with temporary sample files, which were then deleted.

### Rules measured in the browser
Checked at 320, 390, 768 and 1440 px on every page. Result: no problems found.
- Every colour is one of the eleven tokens. White is used on cards, card-style buttons and the input only.
- Cobalt appears on the primary button and the availability dot, and on the focus ring.
- One primary button and one ink band on the home page. None on the other pages.
- No text under 14 px. No uppercase text. All text is left-aligned. Reading text is no wider than 66ch.
- Radius is 8 px or, on chips, 4 px. No shadows, gradients, blur or running animations.
- The only sticky element is the header. The only transitions are colour changes of 120 ms.
- One `h1` per page. Every image has alt text, a width and height, and a 1 px border.
- No sideways scroll at 320 px or at 200% zoom.
- Every link and control is reached with the Tab key and shows the 2 px cobalt ring.
  The first stop is the skip link.
- The canonical and Open Graph address use `adonias-hibeste.vercel.app`, the live address.

### Links
Every internal link and anchor answers. GitHub answers. LinkedIn refuses automated checks, so that
link could not be verified by script.

### Lighthouse 13.9.1, Chrome 159

| Page | Mode | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/work` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/work/hababond` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/work/hababond-social` | mobile | 100 | 100 | 100 | 100 | 1.2 s | 0 | 0 ms |
| `/work/doulado` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/work/sefere-social` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/work/sefere-web` | mobile | 100 | 100 | 100 | 100 | 1.2 s | 0 | 0 ms |
| `/work/sefere-theme-studio` | mobile | 100 | 100 | 100 | 100 | 1.2 s | 0 | 0 ms |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | 0 ms |
| `/work` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |
| `/work/sefere-web` | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms |

These are lab numbers from a local server. INP cannot be measured in a lab run; blocking time is its
nearest lab measure. Run Lighthouse again on the live address after deploying.

### axe-core 4.14.1
Rules: WCAG 2.0, 2.1 and 2.2 at levels A and AA, plus best practices.
Every page at 390 and 1440 px: 0 violations, and nothing left for manual review.
The same check on the sample-content build (home, `/work`, a case study with video): 0 violations.

### The assistant
- `npm run eval`: 28 of 28 questions retrieve the right passage, and the two off-topic questions are refused.
- In the browser, "What has he shipped?" streamed an answer with its sources, and an off-topic question was refused.

## Content still needed from the owner

| File | Unlocks |
|---|---|
| `content/case-studies/*.md` and `public/work/<slug>/cover.png` | Selected work, product rows on `/work`, product case study pages, the AI filters |
| `public/work/<slug>/clip.mp4` and `clip.vtt` | The video at the top of a case study |
| `public/images/adonias.jpg` | The photo column in the opening |
| `content/upwork.json` | The Upwork facts line and profile link |
| `content/reviews.json` | The reviews in Proof |
| `content/faq.md` | Questions clients ask |
