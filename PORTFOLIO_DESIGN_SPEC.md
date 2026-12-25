# Portfolio design specification

Owner: Adonias Hibeste. Site: adonias-portfolio (Next.js 15, Tailwind 4).
This file is the single source of design decisions. Use these tokens and rules.
Do not invent colours, sizes, effects or sections that are not written here.

Theme name: **Quiet Paper**. One word for the feeling: **plain**.
Light theme: a cool off-white page, ink text, one cobalt mark.

---

## 1. Who the site is for

| Visitor | What they want in the first minute |
|---|---|
| Hiring manager or recruiter | Role, stack, where he is, proof he ships, a CV |
| Client (Upwork, LinkedIn, direct) | "Can he solve my problem?", past results, how to reach him |

Reviewers spend only a few minutes on a first visit, and a broken link ends it.
So: one clear priority per screen, nothing decorative, every link tested.

---

## 2. What was studied

More than 30 portfolios were looked at in two curated galleries, and nine were studied
closely (four on the live site, five as full-page gallery captures). Patterns shared by the best:

1. The opening is one to four plain sentences: name, role, what, where, who for.
2. Work is shown as large real images with a name and one sentence. No card chrome.
3. Experience and clients are plain rows: name on the left, year or type on the right.
4. Colour is neutral. Most use no accent colour, or one small one.
5. Lots of empty space. Narrow text column. Left-aligned.
6. Almost no animation.
7. A real photo of the person, small.

Light and dark are about equally common among them. This site is light.
Some reference sites below are dark: study their layout and proportions, not their colours.

Reference sites. Open each, screenshot at 1440 px and 390 px wide, and measure type
sizes, spacing and column widths. Learn the proportions. Never copy layout, text,
images or code.

| Site | Study it for |
|---|---|
| samuelkraft.com | Flat dark page, narrow column, short bio, vertical project list |
| joshuabaker.com | One statement, large empty space, grid of case studies with thumbnails |
| sarasoueidan.com | Opening: large plain sentences beside a real photo |
| adhamdannaway.com | One memorable idea; work cards that show real interface screenshots |
| a1.gallery/website/anders-s-therkildsen | Dark, narrow column: photo, three short paragraphs, one project, experience rows |
| a1.gallery/website/andriy-yurchenko | Freelancer page: bio, selected work rows, experience rows, clear contact terms |
| a1.gallery/website/will-phan | Dark grid of large project images, each with a name and one line |
| a1.gallery/website/onur-coban | Opening made of one large plain paragraph, then one project at a time |

---

## 3. Remove from the current site

- The dark background (`#0a0a0c`) and the amber accent (`#f59e0b`), everywhere.
- The hero glow and every `.glass` surface.
- The pulsing "open to new projects" pill.
- The scrolling tech-stack row.
- The four-number stats strip.
- Numbered section labels (01, 02 ...) and uppercase monospace eyebrows.
- Word-by-word headline animation and all scroll-triggered fades.
- Amber headline colour and any gradient text.
- Card wrappers, drop shadows, sparkle or emoji icons.
- The duplicated skills block.
- The chat assistant from the home page (it moves to `/ask`).

---

## 4. Colour tokens (light only)

| Token | Value | Use | Contrast on bg | On surface |
|---|---|---|---|---|
| `--bg` | `#F6F7F8` | Page background | n/a | n/a |
| `--surface` | `#ECEEF0` | Image wells, code blocks | n/a | n/a |
| `--line` | `#DADDE1` | 1 px dividers and image borders | n/a | n/a |
| `--text` | `#14161A` | Headings, body | 16.9 : 1 | 15.6 : 1 |
| `--text-2` | `#4A4F57` | Secondary text | 7.7 : 1 | 7.1 : 1 |
| `--text-3` | `#636973` | Meta: dates, labels | 5.2 : 1 | 4.8 : 1 |
| `--accent` | `#1D3FD0` | Focus ring, one availability mark | 7.3 : 1 | 6.8 : 1 |

Rules:
- No pure white and no pure black anywhere. The page is never `#FFFFFF`.
- No cream, beige or warm tint. Greys stay cool.
- The accent appears in at most two places per page. Links are `--text`, underlined.
- The one filled button is `--text` background with `--bg` text. It is not blue.
- No gradients, no glow, no blur, no shadows.
- Set `color-scheme: light`. There is no dark theme and no theme switch in this version.

---

## 5. Type

- Family: **Schibsted Grotesk** (variable, open licence), loaded with `next/font`, self-hosted.
  Weights 400, 500, 600. Fallback: `system-ui, sans-serif`.
- **JetBrains Mono** only for real code or command text inside case studies. Never for labels.
- Remove Inter.

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Statement (opening sentences) | `clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)` | 500 | 1.2 | -0.02em |
| Page title (case study) | `clamp(2rem, 1.4rem + 2.4vw, 3rem)` | 600 | 1.1 | -0.025em |
| Project name | 1.125rem | 500 | 1.35 | -0.01em |
| Body | 1.0625rem | 400 | 1.6 | 0 |
| Meta and section label | 0.875rem | 400 | 1.5 | 0 |

Rules:
- Nothing below 0.875rem. Sizes in `rem`, never `px`.
- Reading text is capped at `66ch`.
- Section labels are sentence case in `--text-3` (for example "Selected work").
- Left-align everything. Use `text-wrap: balance` on the statement and titles only.

---

## 6. Space and shape

- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 72, 112, 160.
- Rhythm, not uniformity: 8 to 12 inside a group, 24 to 32 between groups,
  112 to 160 between sections on desktop, 72 on mobile.
- Page width: 1120 px maximum, with 24 px side padding (16 px under 480 px).
- Radius: 8 px on images and the one button. 0 elsewhere.
- Dividers: 1 px `--line`. Use them between rows, not around boxes.
- Breakpoints: 480, 768, 1024.

---

## 7. Home page, in order

1. **Header.** Name on the left as a text link. Right: Work, About, Contact, CV. Not sticky.
2. **Opening.** Three or four statement sentences on the left. A real photo on the right
   (4:5, about 280 px wide, radius 8) from 900 px up; above the text at 96 px wide on mobile.
   Below: a row of text links (Email, CV, LinkedIn, GitHub, Upwork).
   Draft text, owner must approve:
   - "I'm Adonias Hibeste, a full-stack AI developer in Addis Ababa."
   - "I build AI agents, document assistants, and the web and mobile apps around them."
   - "Since 2025 I've built mobile apps with client teams, and AI products of my own."
   - "Open to remote roles and freelance projects. UTC+3."
3. **Selected work.** His own products. The first is full width, the next two share a row.
   Each: a real screenshot (16:10, on `--surface`), the name, one result-first sentence,
   a meta line (role, year, stack), and a "Read the case study" link.
4. **Client work.** Plain rows: year, project, what it was, his role. Each links to a short page.
5. **Services.** Two-column plain list: service name, one line, and "Shown in: <project>".
6. **Reviews.** Two or three real quotes as text, with who and when, and a link to his Upwork profile.
7. **How I work.** Three or four short points, one line each, from the existing site text.
8. **Experience and education.** Rows: dates, role, company, place.
9. **Assistant.** One sentence and a link to `/ask`, presented as a working sample of an AI chatbot.
10. **Contact.** One sentence, the email as a large text link, then the other links.
11. **Footer.** Year, Addis Ababa, and the date the site was last updated.

Only one filled button exists on the page: "Email me" in the Contact section.
Everything else is a text link.

---

## 8. Case study page

Order: title, one-line result, meta row (role, year, stack, status), main image or clip,
then these sections:

1. The problem
2. What I built
3. Decisions (two or three: the choice, why, what it cost)
4. Proof (test numbers, a 60 to 90 second clip, screenshots)
5. Status (what is finished, what is simulated, what is not done)
6. Stack
7. A link to the next case study and to Contact

Text stays in the 66ch column. Images and clips may break out to the full 1120 px.

---

## 9. Images

- Product screenshots are captured from the real running demos with sample data,
  at 2x, in a consistent 16:10 crop. No device mock-ups, no stock images, no generated art.
- Every screenshot and clip has a 1 px `--line` border, so light images do not melt into the page.
- Use `next/image`, with width and height set, lazy loading, and `priority` on the first image.
- Every image has specific alt text.
- If the photo or any content is missing, leave that slot or section out. Never show a placeholder.

---

## 10. Motion

- Link and button colour change: 120 ms ease-out.
- Nothing else moves. No scroll effects, no entrance animation, no parallax, no marquee.
- Respect `prefers-reduced-motion`.

---

## 11. Content rules

- Facts only. No invented numbers, clients, logos or testimonials.
- Own products are labelled "own product" with an honest status such as "working first version".
- Say plainly when something runs in a simulator.
- Show only the projects the owner lists in `content/`. Never add a project from elsewhere.
- Proofread every page. A spelling error costs trust.

---

## 12. Quality bar

- Contrast: at least 4.5 : 1 for all text. Body text is above 7 : 1.
- Keyboard: every link reachable, visible 2 px `--accent` focus ring, a skip link.
- Semantic HTML: one `h1` per page, landmarks, lists for lists.
- Works at 200% zoom and at 320 px wide with no sideways scroll.
- Speed targets on mobile: LCP under 2.5 s, CLS under 0.1, INP under 200 ms.
  Lighthouse 95 or higher in all four categories.
- Fix the canonical and Open Graph address so they match the live address.
- No broken links. Check every one.

---

## 13. Evidence behind the rules

| Rule | Why | Source |
|---|---|---|
| One priority per screen, short pages | Most first visits last under four minutes | blog.uxfol.io/how-hiring-managers-review-ux-portfolios |
| Zero broken links | Three in four reviewers stop at a broken link | same survey |
| No "AI look" | Obvious AI overuse is a named red flag for hiring managers | same survey |
| Off-white page and ink text, not pure white and pure black | The harshest contrast pair strains the eye | toptal.com/designers/ui/dark-ui |
| Contrast 4.5 : 1 floor, 7 : 1 aim | Accessibility minimum and Apple's target for small text | developer.apple.com/design/human-interface-guidelines/dark-mode |
| No cream page with serif type | It is another common generated look | codemyspec.com (design system article) |
| 66ch text column | 45 to 75 characters per line reads best; 66 is the classic ideal | web.dev/learn/design/typography |
| Body line height 1.6, sizes in rem | Respects the reader's own font-size setting | developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography |
| No glow, glass, gradient text, card grids, pulsing pill | These are the listed marks of a generated site | mintlify.com/pbakaus/impeccable (anti-patterns) |
| Decide tokens once, in one file | Stops a coding agent from drifting to its defaults | codemyspec.com (design system article) |

---

## 14. How to carry this out

1. Work on a branch named `redesign`. Do not push or deploy until the owner says so.
2. Screenshot the current site and the reference sites. Write what you measured
   in `docs/design-notes.md`.
3. Put the tokens from sections 4 to 6 in `app/globals.css` and delete the old ones.
4. Rebuild the home page and the case study template to sections 7 and 8.
5. Screenshot every page at 390, 768 and 1440 px. Compare each against section 3 and
   this whole file. Fix every mismatch. Repeat until none remain.
6. Run Lighthouse and an accessibility check. Record the real scores.
7. Report: what changed, the scores, and the list of content still needed from the owner.

Content still needed from the owner:
- A photo: `public/images/adonias.jpg`.
- Review text: `content/reviews.json` (quote, who, when).
- Product case studies: `content/case-studies/*.md` (written separately).
