import fs from "node:fs";
import path from "node:path";
import { imageSize, publicFileExists, type Size } from "./image-size";
import { site } from "./site";

/**
 * Content the owner supplies as files (section 15 of the design spec).
 * Each loader returns null or an empty list when the file is missing,
 * and the page leaves that section out. Nothing here ever returns a placeholder.
 */

const contentDir = path.join(process.cwd(), "content");

export type Img = { src: string; alt: string } & Size;

function readText(file: string): string | null {
  try {
    return fs.readFileSync(path.join(contentDir, file), "utf8");
  } catch {
    return null;
  }
}

function readJson(file: string): unknown {
  const raw = readText(file);
  if (raw === null) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");

/** The photo in the opening: the file named in lib/site.ts. */
export function getPhoto(): ({ src: string } & Size) | null {
  if (!publicFileExists(site.photo)) return null;
  const size = imageSize(site.photo);
  return size ? { src: site.photo, ...size } : null;
}

/* ---------- content/upwork.json ---------- */

export type Upwork = {
  /** The facts that are present, in order: badge, job success, jobs, hours. */
  facts: string[];
  /** The address of the Upwork profile. */
  profile: string;
};

/** Upwork facts: content/upwork.json, { "badge", "jobSuccess", "jobs", "hours", "profile" }. */
export function getUpwork(): Upwork | null {
  const raw = readJson("upwork.json");
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const badge = text(r.badge);
  const jobSuccess = text(r.jobSuccess);
  const jobs = text(r.jobs);
  const hours = text(r.hours);
  const profile = text(r.profile);
  const facts = [
    badge,
    jobSuccess && `${jobSuccess} job success`,
    jobs && `${jobs} jobs`,
    hours && `${hours} hours`,
  ].filter(Boolean);
  const safeProfile = /^https:\/\/(www\.)?upwork\.com\//.test(profile) ? profile : "";
  if (facts.length === 0 && !safeProfile) return null;
  return { facts, profile: safeProfile };
}

/* ---------- content/reviews.json ---------- */

export type Review = { quote: string; name: string; role: string; source: string; date: string };

/** Reviews: content/reviews.json, a list of { "quote", "name", "role", "source", "date" }. */
export function getReviews(): Review[] {
  const raw = readJson("reviews.json");
  if (!Array.isArray(raw)) return [];
  return raw
    .map((r) => ({
      quote: text(r?.quote),
      name: text(r?.name),
      role: text(r?.role),
      source: text(r?.source),
      date: text(r?.date),
    }))
    .filter((r) => r.quote && r.name && r.source && r.date)
    .slice(0, 3);
}

/* ---------- content/faq.md ---------- */

export type Faq = { question: string; answer: string };

/** Questions clients ask: content/faq.md. Each question is a "## " heading, and the answer is the text under it. */
export function getFaq(): Faq[] {
  const raw = readText("faq.md");
  if (raw === null) return [];
  return splitSections(raw)
    .sections.map((s) => ({ question: s.heading, answer: s.text }))
    .filter((f) => f.question && f.answer)
    .slice(0, 5);
}

/* ---------- content/case-studies/*.md ---------- */

export type Category = "ai-agents" | "document-assistants" | "saas" | "mobile";
const categoryKeys: Category[] = ["ai-agents", "document-assistants", "saas", "mobile"];

export type CaseStudy = {
  slug: string;
  title: string;
  /** The first part of the label line, such as "AI agent". */
  type: string;
  /** The filter on /work that shows this project. */
  category: Category | null;
  /** Empty for an own product. */
  client: string;
  year: string;
  /** One sentence with a real number. */
  result: string;
  /** Two or three sentences for the list on /work. */
  summary: string;
  role: string;
  stack: string[];
  status: string;
  /** Three to five steps showing how the system works. */
  flow: string[];
  /** public/work/<slug>/cover.(png|jpg|webp), shown only with `coverAlt` in the front matter. */
  cover: Img | null;
  /** public/work/<slug>/clip.mp4, and clip.vtt for its captions. Shown only when there is a cover for the poster. */
  clip: { src: string; captions: string | null } | null;
  /** A confidential project shows a blurred image, its type and year, and nothing else. */
  confidential: boolean;
  order: number;
  /** The markdown under the front matter. */
  body: string;
};

function parseFrontMatter(source: string): { data: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { data: {}, body: source };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = /^([A-Za-z][\w-]*)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    data[m[1]] = m[2].trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  return { data, body: source.slice(match[0].length) };
}

function parseList(value: string | undefined) {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((s) => s.trim().replace(/^(["'])(.*)\1$/, "$2"))
    .filter(Boolean);
}

/** Splits markdown at its "## " headings. `intro` is any text above the first heading. */
export function splitSections(markdown: string): { intro: string; sections: { heading: string; text: string }[] } {
  const sections: { heading: string; text: string }[] = [];
  const intro: string[] = [];
  let current: { heading: string; lines: string[] } | null = null;
  let inCode = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^(```|~~~)/.test(line)) inCode = !inCode;
    const m = !inCode ? /^##\s+(.+?)\s*#*$/.exec(line) : null;
    if (m) {
      if (current) sections.push({ heading: current.heading, text: current.lines.join("\n").trim() });
      current = { heading: m[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    } else {
      intro.push(line);
    }
  }
  if (current) sections.push({ heading: current.heading, text: current.lines.join("\n").trim() });
  return { intro: intro.join("\n").trim(), sections };
}

function findCover(slug: string): string | null {
  for (const ext of ["png", "jpg", "jpeg", "webp"]) {
    const src = `/work/${slug}/cover.${ext}`;
    if (publicFileExists(src)) return src;
  }
  return null;
}

/** Product case studies: content/case-studies/*.md. The format is described in the README. */
export function getCaseStudies(): CaseStudy[] {
  const dir = path.join(contentDir, "case-studies");
  let files: string[];
  try {
    files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  } catch {
    return [];
  }

  const studies = files.map((file): CaseStudy => {
    const slug = file.replace(/\.md$/, "");
    const { data, body: rawBody } = parseFrontMatter(fs.readFileSync(path.join(dir, file), "utf8"));

    // A first-level heading in the body is taken as the title when the front matter has none.
    let body = rawBody.trim();
    let title = data.title ?? "";
    const heading = /^#\s+(.+)\r?\n?/.exec(body);
    if (heading) {
      if (!title) title = heading[1].trim();
      body = body.slice(heading[0].length).trim();
    }

    // An image is shown only when the file exists and has alt text written for it.
    const coverSrc = findCover(slug);
    const coverSize = coverSrc ? imageSize(coverSrc) : null;
    const coverAlt = data.coverAlt ?? "";
    const cover = coverSrc && coverSize && coverAlt ? { src: coverSrc, alt: coverAlt, ...coverSize } : null;

    const clipSrc = `/work/${slug}/clip.mp4`;
    const captionsSrc = `/work/${slug}/clip.vtt`;
    const clip =
      cover && publicFileExists(clipSrc)
        ? { src: clipSrc, captions: publicFileExists(captionsSrc) ? captionsSrc : null }
        : null;

    const category = categoryKeys.find((k) => k === data.category) ?? null;
    const result = data.result ?? "";

    return {
      slug,
      title: title || slug,
      type: data.type ?? "",
      category,
      client: data.client ?? "",
      year: data.year ?? "",
      result,
      summary: data.summary ?? result,
      role: data.role ?? "",
      stack: parseList(data.stack),
      status: data.status ?? "",
      flow: parseList(data.flow).slice(0, 5),
      cover,
      clip,
      confidential: data.confidential === "true",
      order: data.order !== undefined && Number.isFinite(Number(data.order)) ? Number(data.order) : 999,
      body,
    };
  });

  return studies.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}
