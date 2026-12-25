# Design notes

Working notes for the Quiet Paper redesign. The rules are in `PORTFOLIO_DESIGN_SPEC.md`.
This file records what was measured before the rebuild and what was checked after it.

## How the measurements were taken

Each page was opened in headless Chrome at 1440 x 900 and 390 x 844 and screenshotted.
Type sizes, weights, line heights, colours and widths were read from computed styles.
The screenshots were used for study only and are not kept in the repository.

The four a1.gallery pages show a picture of each portfolio, not the portfolio itself.
Those four were measured from the picture, so they are given as proportions, not pixels.

## The current site (adonias-hibeste.vercel.app, before the redesign)

| What | 1440 px | 390 px |
|---|---|---|
| Page height | 6088 px | 10374 px |
| Background, text | `#0a0a0c`, `#f4f4f5` | same |
| Font | Inter Variable, 16 px base | same |
| Headline | 68 px, weight 800, line height 1.02, tracking -0.035em, second line amber | 44 px |
| Section headings | 44 px, weight 700 | 36 px |
| Body text | 16 to 19 px, `#a1a1aa`, line height 1.63 | 16 to 18 px |
| Smallest text | 11 px tags, 12 px eyebrows | same |
| Header | sticky, blurred, 14 px links, amber button | sticky, menu button |
| Running animations when loaded | 41 | 41 |
| Page width | 1200 px | 20 px side padding |

Found on the page, and listed for removal in section 3 of the spec: dark background, amber
accent, hero glow, glass card on the photo, pulsing availability pill (twice), scrolling
tech row, four-number stats strip, numbered uppercase monospace labels, word-by-word
headline animation, scroll fades, amber headline line, card wrappers with hover lift and
glow shadow, sparkle icons, and the chat assistant in the second screen of the home page.

Other faults found:
- The canonical and Open Graph address pointed to `adonias-portfolio.vercel.app`, which returns 404.
- Three filled buttons are visible in the first screen. The spec allows one on the page.
- Text goes down to 11 px. The spec floor is 0.875rem.

## Reference sites measured live

### samuelkraft.com
- One centred column, 598 px wide at 1440. At 390 it is 362 px with 14 px side padding.
- Every text element is 14 px, weight 500, line height 1.5. Hierarchy comes from colour only:
  name `rgb(237,237,236)`, everything else `rgb(161,160,154)`.
- The section label ("Projects") is the same size as body text, in the secondary colour.
- Bio is four short paragraphs, 35 px from one paragraph top to the next, then a row of underlined text links.
- 95 px from the link row to the section label. 38 px from the label to the first image.
- Project images are 598 x 314 (1.9 : 1) in a plain well, then the name, then two lines of text.
- Taken from it: a section label in the meta colour, text links in a row under the bio,
  one project after another with image, name, short text.

### joshuabaker.com
- Header: name on the left at 18 px weight 500, three links on the right at 14 px. 100 px side padding at 1440, 20 px at 390.
- Opening: one sentence in white and one in grey, both 32 px, line height 1.13, 816 px wide. 20 px at 390.
- About 230 px of empty space between the opening and the first images.
- Case studies sit in a three-column grid: name at 18 px weight 500, description at 14 px, line height 1.43.
- It runs more than 120 animations. That part is not followed.
- Taken from it: name-left, links-right header; the first statement sentence in the main
  colour and the following ones in the secondary colour; 18 px project names.

### sarasoueidan.com
- Light page, no animation, header not sticky. 72 px side padding at 1440, 26 px at 390.
- Header: name at 17.4 px weight 700 on the left, five links at weight 500 on the right. At 390 the links wrap onto several lines; there is no menu button.
- Opening: `h1` at 36 px, then a paragraph at 36 px, weight 400, line height 1.6, in a 618 px column.
- Photo on the right, 392 x 589 (2 : 3), starting 173 px after the text column. At 390 the photo is full width.
- Body text is 20.5 px, line height 1.6, in the same 618 px column.
- The text column is 48% of the content width, the photo 30%.
- Its background is a warm grey. This site stays cool, as the spec requires.
- Taken from it: statement sentences on the left with a real photo on the right, a header
  that wraps instead of collapsing, line height 1.6 for body text.

### adhamdannaway.com
- White page, `#333` text, no animation at rest, header not sticky.
- One idea in the opening: two words at 82 px either side of a portrait.
- Work thumbnails are 314 x 184 (1.71 : 1), radius 8 px, three in a row, each a real interface screenshot.
- Its section label is 14 px uppercase with wide tracking. The uppercase is not followed.
- Taken from it: real interface screenshots as the work images, 8 px image radius.

## Reference sites studied from gallery captures

### anders-s-therkildsen (a1.gallery)
- Dark page. One column about 43% of the page width.
- Order: small photo (about 13% of the page width), three short paragraphs, a small grey label,
  one project image with text beside it, then experience rows.
- Experience rows: role and company on the left, years on the right in grey. Row pitch is about 1.9 times the text size.
- One accent colour, used once, on a single link.
- Taken from it: experience as plain rows, one use of the accent.

### andriy-yurchenko (a1.gallery)
- Light page. One centred column about 43% of the page width.
- Name and role on one line, two bio paragraphs, one line with a contact link.
- Sections are a grey label then rows: name on the left, type or years on the right.
- About five row heights of empty space between sections. Label to first row is a little more than one row height.
- A "Connect" section states availability and terms in plain sentences.
- Taken from it: label then rows for client work and experience; plain contact terms.

### will-phan (a1.gallery)
- Dark page. A four-line introduction, then a three-column grid of images at about 16 : 9.
- Under each image: the name, then one short line in grey. No cards, no borders, no buttons.
- Taken from it: image, name, one line. Nothing else around a project.

### onur-coban (a1.gallery)
- Light page. The opening is one paragraph of large type across about 80% of the page width, six lines long.
- Below it, a contact row between two 1 px lines: label on the left, links on the right.
- A "Last updated" date in small type.
- Then one project at a time: a large name, then a large paragraph.
- Taken from it: an opening made only of large plain sentences, 1 px lines between rows, a last-updated date.

## What the measurements mean for this build

| Decision | Source |
|---|---|
| Header is name left, text links right, wraps on small screens, no menu button | Sara Soueidan, Joshua Baker |
| First statement sentence in `--text`, the rest in `--text-2` | Joshua Baker |
| Section label is small and in the meta colour, above its content | Samuel Kraft, Andriy Yurchenko |
| Client work and experience are rows divided by 1 px lines | Anders Therkildsen, Andriy Yurchenko, Onur Coban |
| A project is an image, a name, one sentence and a meta line | Will Phan, Samuel Kraft |
| Sizes, colours and spacing all come from sections 4 to 6 of the spec, not from these sites | spec |
