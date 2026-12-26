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
| Buttons | One filled ink button on the page | Primary in the brand colour, secondary in white, small ink button in the header |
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
  no flow line, because that information does not exist.
- The home page shows one client card for each client. All nine projects are listed on `/work`.
- A filter chip on `/work` is shown only when at least one project is behind it.
- Sefere Web Portal and Sefere Theme Studio are web apps, not mobile apps. Their type is "Web app", so they show under "All" only.
- Phone screenshots are shown three side by side in a 16:10 well, so the list keeps one image shape.
- The text inputs use the 8 px radius.
- The availability dot was cobalt on the ink band at first, as the spec lists. It is now lime on the emerald band, 6.4 : 1.
  The word "Now" beside it carries the meaning.
- Opening text, the service lines, the three About paragraphs, the assistant's greeting and the contact hints are drafts that the owner must approve.

## Changes the owner asked for after version 2

On 26 December 2026 the owner compared the build with martinkogut.de/en and asked for its facts band,
its large assistant window and its contact form, done better. These four points go beyond the
written spec, at the owner's request:

| Spec, version 2 | Now | Why |
|---|---|---|
| Facts strip with three facts | Six facts: the three, plus client teams, education and profile links | The reference shows six. All six are true and already on the site |
| Assistant in a `--surface` panel | A white card built as a chat window, with its top on the ink band | It reads as a product, not a form. It is light and is not a terminal |
| The ink band once per page | The band opens the home page (facts and the assistant heading) and closes it (Contact) | The reference closes on a band. It gives the page a clear end |
| Contact: sentence, email, links | The same, plus a message form in a card, and "It helps to say" hints | A visitor can write without leaving the page |

Later the same day the owner asked for three more changes, after looking at martinkogut.de/en and
andrejgajdos.com/projects again:

| Before | Now | Why |
|---|---|---|
| The band was ink, `#14161A` | The band is the brand colour, emerald `#0B5A43`, with body text tint `#CFE9DD` and small labels in lime `#C8F31D` | The owner wanted a colour band like the reference, not black and white. The first build used cobalt. The owner did not want blue, turned down twelve other colours and then asked for the colour to be chosen for them |
| Only the home page had bands | Every page opens with the band (title and first facts) and closes with the Contact band and form | The owner asked for all pages to look like the reference |
| `/work` rows had a small 16:10 image | Each row has a large 4:3 well in the brand colour with the screenshots on it, a larger name, and a "Built with" list | The owner asked for the way andrejgajdos.com shows work |
| Home client cards were text only | Each card starts with its screenshots in a well | The same request |

What follows from the colour:
- Emerald replaces the spec's cobalt accent. It is the band, the image wells, the primary button and the focus ring. The spec's rule that the accent appears in three places only no longer holds.
- In the light theme lime is used only on the band and in the assistant window. It is outside the spec.
- Why emerald: it reads as a colour and not as black, it is far from the blue most developer sites use, app screenshots of any colour sit well on it, and light text on it reaches 7.6 : 1.
- The header button and the chosen filter chip stay ink, so they stand out on the band.
- The focus ring is light on the band and emerald everywhere else, because an emerald ring cannot be seen on emerald.
- Contrast on the band: text 7.6 : 1, tinted text 6.4 : 1, lime labels 6.4 : 1.
- To change the brand colour, change `--accent`, `--band`, `--band-label` and `--band-detail` in `app/globals.css`.

Sizes, spacing and radius still come from sections 4 to 6.

In the evening the owner asked for the photo, a better looking assistant that is not white, Amharic, and a
light and dark mode:

| Before | Now | Why |
|---|---|---|
| No photo | The owner's portrait in the opening, in the assistant's title bar, in the browser tab and in link previews | The owner supplied the photo. It is `public/images/adonias.jpg`; the round one is cut from it |
| The assistant was a white card | A dark green window in both themes, with the photo, a lime ring, message bubbles and a lime "Ask" button | The owner did not like it white. It is still not a terminal: normal type, no fake prompt |
| Light only | Light and dark. The first visit follows the device, the button in the header changes it, the choice is kept | The owner asked. The spec is light only |
| English only | Every page also in Amharic under `/am`, with a link in the header to the same page in the other language | The owner asked |

### The dark theme
- The emerald band stays the same in both themes. The page around it goes near black with a green tint, `#0D1311`.
- Emerald is too dark to read on that, so the accent becomes the lime `#C8F31D`: the primary button and the focus ring.
- A short script in the page head sets the theme before anything is drawn, so there is no flash.
  The "not found" page is drawn in the browser, so there the button sets it just before the first paint.

### Amharic
- The Amharic text was written with the site, not by the owner. The owner should read it before it goes live.
- The owner's name stays in Latin letters until the owner gives the Amharic spelling.
- Letters are Noto Sans Ethiopic, loaded only on the Amharic pages. It adds about 200 KB there.
  Headings are a little smaller and lines looser, because Ethiopic letters are taller.
- The free model wrote broken Amharic and sometimes nothing. So Amharic questions are matched with a word list
  and answered with passages written by hand. `LLM_MODEL_AM` turns on a model for them.
- SalesVal, Applyvue and EthioParts are written in English only, so their text is in English on the Amharic pages and marked as English for screen readers.

### The chat window
- Title bar with the assistant's name, what it answers from, and a "Live" chip.
- The conversation starts with a greeting and three suggested questions. It scrolls inside the window, so the page never jumps.
- The visitor's question sits in an emerald bubble on the right, the answer in a dark bubble on the left, then its sources as chips that link to the CV, a case study or a section.
- When the model says it does not have the answer, no sources are shown.
- "Stop" replaces "Ask" while an answer is arriving. "Start a new chat" clears the window.
- A screen reader hears each answer once, when it is complete, not word by word.
- The "Ask" button is lime. It is the main action inside the window.
- Three dots move while an answer is being prepared. It is the only animation on the site and it is off for "reduce motion".

### The contact form
- Visible labels above every field. Errors appear under the field, are tied to it for screen readers, and focus moves to the first one.
- After sending, the form is replaced by a confirmation and focus moves to it.
- Sending is described in the README. Without a mail key the button opens the visitor's email app instead.

### The projects arrive (27 December 2026)
- The owner supplied SalesVal, Applyvue and EthioParts. Their files are used exactly as supplied.
- The client projects moved from code to the same format in `content/case-studies/`. Every sentence was compared with the old text by script: no difference.
- The assistant reads only `content/`. The facts from the CV moved to `content/profile.md` word for word.
- The files have a `summary` and no separate result sentence, so the summary is on the card and at the top of the page.
- The screenshots stand under "Proof", as section 10 says, after the video, as section 11 says.
- Both videos have captions in the picture. The captions track is there to turn on, but it is not on by itself, because the words would show twice.
- The demo is a white button on the band, so there is still no second primary button on the screen.

## Checks after the rebuild

Run on the production build, served locally, on 27 December 2026.
Pages: `/`, `/work`, the nine `/work/<slug>` pages and the 404 page, in English and in Amharic, in the light and the dark theme.

### Screenshots
Every page was captured at 320, 390, 768 and 1440 px and compared with the spec.
The sections that need content files were checked with temporary sample files, which were then deleted.

### Rules measured in the browser
Checked at 320, 390, 768 and 1440 px on every page. Result: no problems found.
- Every colour is one of the tokens of its theme, or of the assistant window. In the light theme white is used on cards, card-style buttons, chips that are links or buttons, and the inputs.
- In the light theme emerald appears on the band, the image wells, the primary button, the visitor's chat bubbles and the focus ring.
- No two primary buttons share a screen. The home page has one at the top and one in the contact form.
- No text under 14 px. No uppercase text. All text is left-aligned, except the visitor's chat bubbles. Reading text is no wider than 66ch.
- Radius is 8 px or, on chips, 4 px. The photo in the assistant is round. No shadows, gradients, blur or animations running when the page is idle.
- The only sticky element is the header. The only transitions are colour changes of 120 ms.
- One `h1` per page. Every image has a width, a height and a border. Every image has alt text except the small photo in the assistant, which is decoration.
- No sideways scroll at 320 px or at 200% zoom.
- Every link and control is reached with the Tab key and shows the 2 px ring.
  The ring is emerald in the light theme, lime in the dark theme and in the assistant, and light on the band. The first stop is the skip link.
- The canonical and Open Graph address use `adonias-hibeste.vercel.app`, the live address.

### Links
Every internal link and anchor answers. GitHub answers. LinkedIn refuses automated checks, so that
link could not be verified by script.

### Behaviour tested in a browser
- Assistant: a suggested question streams an answer with linked sources. A typed question sent with Enter works.
  An off-topic question is refused. "Stop" keeps the words that had arrived. "Start a new chat" clears the window.
  The page does not scroll while the conversation does.
- Form: empty submit shows three errors and focuses the name. A bad email is caught. With a mail key that the
  service rejects, the form says the message could not be sent and offers the email address.
  The "Message sent" screen was checked with a simulated success. The route rejects bad input, ignores the
  hidden-field trap, and limits a sender to 5 messages an hour.
- Theme button: changes the theme, and the choice stays after a reload and on other pages.
- Language link: opens the same page in the other language and keeps the theme.
- Amharic: a typed question gets an Amharic answer with a linked source, an off-topic one is refused, and the form shows its errors in Amharic.
- Not tested: a real delivery to the inbox. That needs a real Resend key.
- Without a key: the button opens a `mailto:` link with the subject and message filled in.

### Lighthouse 13.9.1

| Page | Mode | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 | 100 | 1.3 s | 0 | 0 ms |
| `/work` | mobile | 100 | 100 | 100 | 100 | 1.1 s | 0 | 0 ms |
| `/work/salesval` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/work/applyvue` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/work/ethioparts` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/am` | mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 | 0 ms |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms |
| `/work/salesval` | desktop | 99 | 100 | 100 | 100 | 1.0 s | 0 | 0 ms |

These are lab numbers from a local server. INP cannot be measured in a lab run; blocking time is its
nearest lab measure. Run Lighthouse again on the live address after deploying.

### axe-core 4.14.1
Rules: WCAG 2.0, 2.1 and 2.2 at levels A and AA, plus best practices.
24 pages at 390 and 1440 px in both themes, 96 views: 0 violations.

### The assistant
- `npm run eval`: 53 of 53 questions, 13 of them in Amharic, retrieve the right passage, and the off-topic questions are refused.

## Compared with the reference, martinkogut.de/en

Measured on the same day with the same tools. The reference was measured live over the network and this
build on a local server, so the speed numbers favour this build and must be measured again after deploying.

| Measure | This build, home page | Reference |
|---|---|---|
| Lighthouse mobile: performance, accessibility, best practices, SEO | 100, 100, 100, 100 | 98, 96, 81, 100 |
| Lighthouse desktop: the same four | 100, 100, 100, 100 | 92, 96, 81, 100 |
| axe-core violations | 0 | 2 rules: colour contrast on 3 elements, and a label that does not match its visible text |
| Page weight | 249 KB, 447 KB in Amharic | 2,214 KB |
| Smallest text | 14 px | 12 px |
| Form fields | Visible labels, errors tied to fields | Placeholder text in place of labels |
| Assistant answers | Sources are links to the CV or the case study | Sources shown |

Where the reference is still ahead, all of it content the owner has to supply:
- A "Book a call" link.
- A form that already delivers to an inbox.

## Content still needed from the owner

| File | Unlocks |
|---|---|
| `public/work/ethioparts/clip.mp4` with its poster and captions | The video at the top of the EthioParts case study |
| `content/upwork.json` | The Upwork facts line and profile link |
| `content/reviews.json` | The reviews in Proof |
| `content/faq.md` | Questions clients ask |
| `RESEND_API_KEY` (a setting, not a file) | The contact form sending straight to the inbox |
| `links.booking` in `lib/site.ts` | The "Book a call" button |
