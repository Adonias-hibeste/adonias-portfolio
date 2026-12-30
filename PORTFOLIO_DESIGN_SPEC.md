# Portfolio design specification (version 2)

Owner: Adonias Hibeste. Site: adonias-portfolio (Next.js 15, Tailwind 4).
This file is the single source of design decisions. It replaces version 1 completely.
Use these tokens and rules. Do not invent colours, sizes, effects or sections that are not written here.

Theme name: **Clear Paper**. One word for the feeling: **confident**.
Light theme: a cool off-white page, ink text, white cards, one ink band, one cobalt accent.

---

## 1. Who the site is for

| Visitor | What they want in the first minute |
|---|---|
| Hiring manager or recruiter | Role, stack, where he is, proof he ships, a CV |
| Client (Upwork, LinkedIn, direct) | "Can he solve my problem?", past results, how to reach him |

Most first visits last a few minutes, and a broken link ends them.
So: one clear priority per screen, real proof early, every link tested.

---

## 2. Reference sites

Open each, screenshot at 1440 px and 390 px wide, and measure type sizes, spacing and column widths.
Learn structure and proportions. Never copy layout pixel for pixel, text, images, marks or code.

| Site | Study it for |
|---|---|
| martinkogut.de/en | **Main model.** Opening with headline and large photo, facts strip, live assistant near the top, project cards with label, client, result and a small flow diagram, services as a two-column list |
| andrejgajdos.com/projects | A long list of projects in one repeated format with real screenshots; a confidential project shown blurred |
| yashsoni.dev | Proof only: one line of Upwork facts, reviews that name source and date, own products marked live. Do not take its visual design |
| samuelkraft.com | Calm spacing and restraint |

---

## 3. Never use

From the old site and from weaker reference sites:

- Dark page background, amber accent, glow, `.glass`, gradients, gradient text.
- Pulsing pills, scrolling tech-stack rows, animated counters, typing-animation headlines.
- Cartoon avatars, terminal windows, dotted or grid backgrounds, neon colours.
- Numbered section labels (01, 02), uppercase monospace eyebrows.
- Scroll-triggered animation of any kind.
- Emoji or sparkle icons. Drop shadows.
- A duplicated skills block.

---

## 4. Colour tokens (light only)

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--bg` | `#F6F7F8` | Page background | n/a |
| `--surface` | `#ECEEF0` | Image wells, assistant panel, code blocks | n/a |
| `--card` | `#FFFFFF` | Cards only | n/a |
| `--line` | `#DADDE1` | 1 px borders and dividers | n/a |
| `--text` | `#14161A` | Headings, body | 16.9 : 1 on bg, 18.1 : 1 on card |
| `--text-2` | `#4A4F57` | Secondary text | 7.7 : 1 on bg, 8.2 : 1 on card |
| `--text-3` | `#636973` | Labels, dates | 5.2 : 1 on bg, 5.5 : 1 on card |
| `--accent` | `#1D3FD0` | Primary button, focus ring, availability dot | 7.3 : 1 on bg |
| `--band` | `#14161A` | The facts strip background | n/a |
| `--band-text` | `#F6F7F8` | Text on the band | 16.9 : 1 |
| `--band-label` | `#A9AEB6` | Labels on the band | 8.1 : 1 |

Rules:
- The page is never pure white. Only cards are white.
- No cream, beige or warm tint. Greys stay cool.
- Cobalt appears only on the primary button, the focus ring and the availability dot.
- Text links are `--text`, underlined.
- The ink band is used once per page.
- Set `color-scheme: light`. No dark theme and no theme switch.

---

## 5. Type

- Family: **Schibsted Grotesk** (variable, open licence), loaded with `next/font`, self-hosted.
  Weights 400, 500, 600. Fallback: `system-ui, sans-serif`.
- **JetBrains Mono** only for real code inside case studies. Never for labels.
- Remove Inter.

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Headline (home opening) | `clamp(2rem, 1.2rem + 3.2vw, 3.25rem)` | 600 | 1.1 | -0.025em |
| Page title | `clamp(2rem, 1.4rem + 2.4vw, 3rem)` | 600 | 1.1 | -0.025em |
| Section heading | `clamp(1.5rem, 1.2rem + 1.2vw, 2rem)` | 600 | 1.2 | -0.02em |
| Card title | 1.125rem | 500 | 1.35 | -0.01em |
| Lead paragraph | 1.1875rem | 400 | 1.55 | 0 |
| Body | 1.0625rem | 400 | 1.6 | 0 |
| Label and meta | 0.875rem | 400 | 1.5 | 0 |

Rules:
- Nothing below 0.875rem. Sizes in `rem`.
- Reading text is capped at `66ch`.
- Labels are sentence case in `--text-3`.
- Left-align everything. `text-wrap: balance` on headlines only.

---

## 6. Space and shape

- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 72, 112.
- 8 to 12 inside a group, 24 to 32 between groups, 112 between sections on desktop, 72 on mobile.
- Page width: 1120 px maximum, 24 px side padding (16 px under 480 px).
- Radius: 8 px on cards, images and buttons. 4 px on small chips.
- Cards: `--card` background, 1 px `--line` border, 24 px padding, no shadow.
- Breakpoints: 480, 768, 1024.

---

## 7. Components

**Header.** Sticky, `--bg` background, 1 px `--line` bottom border. Name on the left as a text link.
Right: Work, Services, About, Contact, then a small "Get in touch" button (ink background, light text).
On mobile: name, the button, and a menu button that opens the links, on one row from 320 px up.

**Buttons.** Primary: `--accent` background, `--band-text` text. Secondary: `--card` background,
1 px `--line` border, `--text` text. At most one primary button is visible on a screen.

**Facts strip.** The ink band, full page width, three columns: label above, value below.
Stacks to one column under 768 px.

**Project card.** In this order:
1. Label line: type, then "Own product" or the client, then the year.
2. Project name.
3. One result sentence with a real number.
4. Flow line: three to five small bordered steps showing how the system works.
5. Stack line in `--text-3`: up to six names. The full list is on the case study.
6. The whole card links to the case study. Hover: border changes to `--text-3`.

Phones show the card without the flow line and the stack line.
A wide screenshot has no frame. Phone screenshots stand three side by side in a well of the band color.

**Featured card.** The same parts in a two-column card: real screenshot on the left (16:10), text on the right.

**Chip.** Small bordered label, 4 px radius. Used for flow steps and filter buttons.

**Review.** The quote, then name, role, and the source with date (for example "Upwork, 5.0, Jul 2026").
One phrase in each quote may be weight 500.
A review with a screenshot is shown as that picture, in a frame of the same size as the others, with no caption
and no link. A review with long lines may take the whole row.

---

## 8. Home page, in order

1. **Header.**
2. **Opening.** Two columns from 900 px up.
   - Left: headline, one lead paragraph, then two buttons:
     "Tell me about your project" (primary, goes to Contact) and "See my work" (secondary).
   - Right: a real photo, 4:5, radius 8, filling the column height.
   - If the photo file is missing, the opening is one column. Never show a placeholder.
   - Draft text, owner must approve:
     - Headline: "I build AI agents and the apps around them."
     - Lead: "Full-stack AI developer. I design, build and ship AI products end to end:
       agents that answer customers, assistants that read documents, and the web and
       mobile apps they run in."
3. **Facts strip.** Availability: "Now". I build: "AI agents · Document assistants · Web and mobile apps".
   Location: "Addis Ababa · UTC+3 · Remote".
4. **Ask this site.** The existing assistant, moved up as live proof of the chatbot service.
   - A `--surface` panel with a "Live" mark, three suggested questions as chips, and the input.
   - One line under it: what it is built with, and that messages go to the model provider.
   - Light theme only. It must not look like a terminal.
   - Update its knowledge to cover only the projects in `content/`.
5. **Selected work.** Heading "Selected work". SalesVal as the featured card, then ApplyVue and
   EthioParts as two project cards. Then a text link "All work".
6. **Client work.** Three project cards for Sefere, Doulado and Hababond, using the existing site text.
7. **How I can help.** Two columns: the heading on the left, the list on the right.
   Each item is a name, one line that says what the client gets, and "Shown in: <project>".
   - AI chat agents (WhatsApp, Telegram, web)
   - Document assistants that answer from your own files
   - AI web apps and SaaS
   - Mobile apps (Flutter, React Native)
8. **Proof.** One line of Upwork facts from `content/upwork.json`, then two or three reviews
   from `content/reviews.json`, then a link to the Upwork profile.
9. **Questions clients ask.** From `content/faq.md`. Four or five short questions and answers.
10. **About.** Three short paragraphs, then experience and education as plain rows
    (dates, role, company, place), then a CV link.
11. **Contact.** Heading "Let's talk", one sentence, the email as a large text link, other links.
12. **Footer.** Year, Addis Ababa, and the date the site was last updated.

Flow lines for the product cards:
- SalesVal: Message → Search listings → Check numbers → Reply or hand off
- ApplyVue: Job post → Read fields → Draft → Three checks → Sign
- EthioParts: Sale at counter → Saved on device → Sent once → Stock and money updated

---

## 9. All work page (`/work`)

- Every project the owner lists in `content/`, newest first, in one repeated format:
  real screenshot on the left (16:10), then label line, name, two or three sentences, the stack on one line, link.
- Filter chips above the list: All, AI agents, Document assistants, SaaS, Mobile.
  The filter works without a page reload and is usable by keyboard.
  The chips are hidden until there are at least nine projects. No totals and no numbering.
- A project marked `confidential: true` shows a blurred image, the line "Confidential project",
  its type and year, and nothing else. No name, client or link.

---

## 10. Case study page

Order: label line, title, one-line result, demo link, then the main video or image,
then the meta row (role, year), then these sections:

1. The problem
2. What I built
3. How it works (the flow line, larger, then a box diagram of the system: one row for each layer)
4. Decisions (two or three: the choice, why, what it cost)
5. Stack (the full list, here only)
6. What's next (up to three items, in plain words: what is still to be connected, tested or built)
7. Proof (test numbers, screenshots)
8. Links to the next case study and to Contact

Text stays in the 66ch column. Images and video may use the full 1120 px.

---

## 11. Images and video

**On cards and lists:** still screenshots only. They load at once and can be read at a glance.

**On case study pages:** one video of 60 to 90 seconds at the top when the file exists,
followed by three or four stills.

Video rules:
- Click to play. Never autoplay. `preload="none"` with a poster image.
- 1920 x 1080, H.264 MP4, under 15 MB, with native controls.
- Captions on screen, because many people watch without sound. Include a captions track.
- The first ten seconds must show the product doing its main job.
- If there is no video file, show the cover image instead. Never show an empty player.

Image rules:
- Screenshots come from the real running demos with sample data, at 2x, cropped 16:10.
  A wider frame from a product film is shown whole on the case study.
- No device mock-ups, stock images or generated art.
- Every image has a 1 px `--line` border, set width and height, lazy loading
  (`priority` on the first), and specific alt text.

---

## 12. Motion

- Link, button and card border colour change: 120 ms ease-out.
- The mobile menu and the work filter may change without animation.
- Nothing else moves. Respect `prefers-reduced-motion`.

---

## 13. Content rules

- Facts only. No invented numbers, clients, logos or reviews.
- Every number on the site must come from a file in `content/`.
- Own products are labelled "Own product".
- No status labels, such as "pre-launch" or "simulator mode". "What's next" says plainly what is still to come, and no other text claims it is done.
- All wording follows the owner's voice guide. Where draft text in this file disagrees with it, the guide wins.
- Show only the projects the owner lists in `content/`. Never add a project from elsewhere.
- If a content file is missing, leave that section out. Never show a placeholder.
- Proofread every page.

---

## 14. Quality bar

- Contrast: at least 4.5 : 1 for all text.
- Keyboard: every control reachable, visible 2 px `--accent` focus ring, a skip link.
- Semantic HTML: one `h1` per page, landmarks, lists for lists.
- Works at 200% zoom and at 320 px wide with no sideways scroll.
- Speed targets on mobile: LCP under 2.5 s, CLS under 0.1, INP under 200 ms.
  Lighthouse 95 or higher in all four categories.
- The canonical and Open Graph address match the live address.
- No broken links. Check every one.

---

## 15. Content files the site reads

| File | Holds | Needed for |
|---|---|---|
| `content/case-studies/*.md` | Product case studies with front matter | Selected work, All work, case study pages |
| `public/work/<slug>/` | Screenshots and `clip.mp4` per project | Cards and case study pages |
| `public/images/adonias.jpg` | His photo | Opening |
| `content/upwork.json` | Badge, job success, jobs, hours, profile link | Proof |
| `content/reviews.json` | Screenshot, quote, name, role, source, date | Proof |
| `content/faq.md` | Questions and answers | Questions clients ask |

---

## 16. How to carry this out

1. Work on the branch `redesign`. Do not push or deploy until the owner says so.
2. Screenshot the reference sites and the current state of this branch.
   Write what you measured in `docs/design-notes.md`.
3. Put the tokens from sections 4 to 6 in `app/globals.css`. Delete all older tokens.
4. Build the components in section 7, then the pages in sections 8 to 10.
5. Screenshot every page at 390, 768 and 1440 px. Compare each against this whole file,
   and against section 3 in particular. Fix every mismatch. Repeat until none remain.
6. Run Lighthouse and an accessibility check. Record the real scores.
7. Report: what changed, the scores, and the content files still missing.
