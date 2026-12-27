import fs from "node:fs";
import path from "node:path";
import type { Lang } from "./i18n";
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

export type Review = { quote: string; name: string; role: string; source: string; date: string; image: Img | null };

/**
 * Reviews: content/reviews.json, a list of { "image", "quote", "name", "role", "source", "date" }.
 * With an `image`, the page shows that screenshot, and the words are its alt text and what the assistant knows.
 */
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
      image: toImage(
        text(r?.image),
        `${[text(r?.source), text(r?.role), text(r?.date)].filter(Boolean).join(", ")}. "${text(r?.quote)}" ${text(r?.name)}`,
      ),
    }))
    .filter((r) => r.quote && r.name && r.source && r.date);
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

/* ---------- content/profile.md ---------- */

/**
 * What the assistant knows about Adonias that is not a project: content/profile.md, and content/profile.am.md
 * in Amharic. Each passage is a "## Heading {#id}" with its text under it.
 */
export function getProfile(lang: Lang = "en"): { id: string; title: string; text: string }[] {
  const raw = readText(lang === "am" ? "profile.am.md" : "profile.md");
  if (raw === null) return [];
  return splitSections(raw).sections.flatMap((s) => {
    const m = /^(.*?)\s*\{#([\w-]+)\}$/.exec(s.heading);
    return m && s.text ? [{ id: m[2], title: m[1], text: s.text }] : [];
  });
}

/* ---------- content/case-studies/*.md ---------- */

export type Category = "ai-agents" | "document-assistants" | "saas" | "mobile";

/** The `types` of a case study that have a filter on /work. Any other type is shown under "All" only. */
const typeCategories: Record<string, Category> = {
  "ai agents": "ai-agents",
  "document assistants": "document-assistants",
  saas: "saas",
  mobile: "mobile",
};
export const categoryOf = (type: string): Category | null => typeCategories[type.toLowerCase()] ?? null;

export type CaseStudy = {
  slug: string;
  title: string;
  /** True when `kind` is "Own product". Otherwise `kind` is the client. */
  own: boolean;
  kind: string;
  /** What the project is, such as "AI agents" or "Web app". */
  types: string[];
  /** The filters on /work that show this project. */
  categories: Category[];
  year: string;
  /** For client work: the months of the work. */
  period: string;
  /** One to three sentences, for the cards, the list on /work and the top of the page. */
  summary: string;
  role: string;
  stack: string[];
  /** Up to six names from `stack`, for the cards and the list on /work. */
  highlights: string[];
  status: string;
  /** Three to five steps showing how the system works. */
  flow: string[];
  /** How the parts of the system fit together: one layer for each `system` line. */
  system: Layer[];
  /** The address of the demo. Empty: "Demo on request" is shown. Null: the file has no `demo` line, and nothing is shown. */
  demo: string | null;
  /** The client's full name and place, for the assistant. */
  client: string;
  location: string;
  /** Extra search words for the assistant. */
  keywords: string[];
  /** The assistant's own answer about the project, in the Amharic files. */
  assistant: string;
  /** "phone" when the screenshots are tall. */
  format: "desktop" | "phone";
  cover: Img | null;
  /** Shown only when the video file and its poster exist. */
  clip: { src: string; poster: string; captions: string | null } | null;
  /** Every screenshot listed under `shots`, in order. One without its file or its description is left out. */
  shots: Img[];
  /** A confidential project shows a blurred image, its type and year, and nothing else. */
  confidential: boolean;
  /** The language the text is written in. */
  lang: Lang;
  /** The markdown under the front matter. */
  body: string;
};

export type Layer = { name: string; parts: string[] };
type Shot = { file: string; show: string };
type FrontMatter = { data: Record<string, string>; shots: Shot[]; system: Layer[]; body: string };

/** Front matter: "name: value" lines, the `shots` list of files with what each one shows, and the `system` lines ("layer > part | part"). */
function parseFrontMatter(source: string): FrontMatter {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { data: {}, shots: [], system: [], body: source };
  const data: Record<string, string> = {};
  const shots: Shot[] = [];
  const system: Layer[] = [];
  const clean = (v: string) => v.trim().replace(/^(["'])(.*)\1$/, "$2");
  for (const line of match[1].split(/\r?\n/)) {
    const file = /^\s*-\s+file\s*:\s*(.*)$/.exec(line);
    const show = /^\s+show\s*:\s*(.*)$/.exec(line);
    const field = /^([A-Za-z][\w-]*)\s*:\s*(.*)$/.exec(line);
    if (file) shots.push({ file: clean(file[1]), show: "" });
    else if (show && shots.length > 0) shots[shots.length - 1].show = clean(show[1]);
    else if (field?.[1] === "system") {
      const [name, parts = ""] = field[2].split(" > ");
      system.push({ name: name.trim(), parts: parts.split("|").map((p) => p.trim()).filter(Boolean) });
    } else if (field) data[field[1]] = clean(field[2]);
  }
  return { data, shots, system, body: source.slice(match[0].length).trim() };
}

function parseList(value: string | undefined) {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((s) => s.trim().replace(/^(["'])(.*)\1$/, "$2"))
    .filter(Boolean);
}

/** Splits markdown at its "## " headings, or at the headings of another level. `intro` is any text above the first heading. */
export function splitSections(
  markdown: string,
  level: "##" | "###" = "##",
): { intro: string; sections: { heading: string; text: string }[] } {
  const sections: { heading: string; text: string }[] = [];
  const intro: string[] = [];
  let current: { heading: string; lines: string[] } | null = null;
  let inCode = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^(```|~~~)/.test(line)) inCode = !inCode;
    const m = !inCode ? new RegExp(`^${level}\\s+(.+?)\\s*#*$`).exec(line) : null;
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

/** An image is used only when its file exists and there is a description for it. */
function toImage(src: string, alt: string): Img | null {
  const size = src && alt ? imageSize(src) : null;
  return size ? { src, alt, ...size } : null;
}

const existing = (src: string | undefined) => (src && publicFileExists(src) ? src : null);

/**
 * Every project on the site: content/case-studies/*.md, by file name. The format is described in the README.
 * A file of the same name in content/case-studies/am/ holds the Amharic text. Without one,
 * the project is shown as written.
 */
export function getCaseStudies(lang: Lang = "en"): CaseStudy[] {
  const dir = path.join(contentDir, "case-studies");
  let files: string[];
  try {
    files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  } catch {
    return [];
  }

  return files.map((file): CaseStudy => {
    const slug = file.replace(/\.md$/, "");
    const base = parseFrontMatter(fs.readFileSync(path.join(dir, file), "utf8"));
    const translation = lang === "en" ? null : readText(path.join("case-studies", lang, file));
    const local = translation === null ? null : parseFrontMatter(translation);
    const data = { ...base.data, ...local?.data };

    const alts = new Map([...base.shots, ...(local?.shots ?? [])].map((s) => [s.file, s.show]));
    const shots = base.shots
      .map((s) => toImage(`/work/${slug}/${s.file}`, alts.get(s.file) ?? ""))
      .filter((s): s is Img => s !== null);

    const clipSrc = existing(data.clip);
    const cover = shots.find((s) => s.src === data.cover) ?? null;
    const poster = existing(data.poster) ?? cover?.src;

    return {
      slug,
      title: data.title || slug,
      own: base.data.kind?.toLowerCase() === "own product",
      kind: data.kind ?? "",
      types: parseList(data.types),
      categories: parseList(base.data.types)
        .map(categoryOf)
        .filter((c): c is Category => c !== null),
      year: data.year ?? "",
      period: data.period ?? "",
      summary: data.summary ?? "",
      role: data.role ?? "",
      stack: parseList(data.stack),
      highlights: (data.highlights ? parseList(data.highlights) : parseList(data.stack)).slice(0, 6),
      status: data.status ?? "",
      flow: parseList(data.flow).slice(0, 5),
      system: base.system,
      demo: data.demo === undefined ? null : /^https:\/\//.test(data.demo) ? data.demo : "",
      client: data.client ?? "",
      location: data.location ?? "",
      keywords: parseList(data.keywords),
      assistant: data.assistant ?? "",
      format: data.format === "phone" ? "phone" : "desktop",
      cover,
      clip: clipSrc && poster ? { src: clipSrc, poster, captions: existing(data.captions) } : null,
      shots,
      confidential: data.confidential === "true",
      lang: local ? lang : "en",
      body: local?.body || base.body,
    };
  });
}
