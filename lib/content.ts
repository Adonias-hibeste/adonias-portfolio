import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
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
  /** "Own product", "Client work" or "Employment". */
  kind: string;
  /** True when `kind` is "Own product". */
  own: boolean;
  /** What the project is, such as "AI agents" or "Web app". */
  types: string[];
  /** The filters on /work that show this project. */
  categories: Category[];
  year: string;
  /** For client work: the months of the work. */
  period: string;
  /** At most 160 characters, for the page description in search results and link previews, and for the CV. */
  one_line: string;
  /** One to three sentences, for the cards, the list on /work and the top of the page. */
  summary: string;
  role: string;
  stack: string[];
  /** Up to six names from `stack`, for the cards and the list on /work. */
  stack_top: string[];
  /** Live, Pre-launch, Simulator mode or In development. */
  status_word: string;
  /** One sentence. It always starts with `status_word` when the file has one. */
  status: string;
  /** Three to five steps showing how the system works. */
  flow: string[];
  /** How the parts of the system fit together: one layer for each `system` line. */
  system: Layer[];
  /** Pages that open without signing in, such as the demo. An own product without one shows "Demo on request". */
  links: StudyLink[];
  /** Test results and other measured numbers. They become a table under "Proof" when the text there has none. */
  proof: ProofRow[];
  /** The three lines for the CV. The site does not show them. */
  cv_bullets: string[];
  /** The client's or employer's full name and place. The name is in the label line, both are for the assistant. */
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
  /** The square cut of the video, for posts elsewhere. The design spec has no place for it on the site. */
  clip_square: string | null;
  /** Every screenshot listed under `shots`, in order. One without its file or its description is left out. */
  shots: Img[];
  /** A confidential project shows a blurred image, its type and year, and nothing else. */
  confidential: boolean;
  /** The language the text is written in. */
  lang: Lang;
  /** The markdown under the front matter, with "Proof" last. */
  body: string;
  /** The record of the hand-off from the project's session. Never shown, and never given to the assistant. */
  handoff: { spec: string; exported_at: string; commit: string; changes: string[]; questions: string[] };
};

export type Layer = { name: string; parts: string[] };
export type StudyLink = { label: string; url: string };
export type ProofRow = { label: string; value: string; date: string };
type FrontMatter = { data: Record<string, unknown>; body: string };

const KINDS = ["Own product", "Client work", "Employment"];
const STATUS_WORDS = ["Live", "Pre-launch", "Simulator mode", "In development"];

/** Front matter is YAML. Every value stays text, so a year, a date or a commit is never changed into a number. */
function parseFrontMatter(source: string, file: string): FrontMatter {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { data: {}, body: source };
  try {
    const data: unknown = parse(match[1], { schema: "failsafe" });
    return {
      data: data && typeof data === "object" ? (data as Record<string, unknown>) : {},
      body: source.slice(match[0].length).trim(),
    };
  } catch (e) {
    throw new Error(`${file}: the front matter cannot be read. ${(e as Error).message}`);
  }
}

/** A list of texts. One text on its own counts as a list of one. */
const texts = (v: unknown) => (Array.isArray(v) ? v : [v]).map(text).filter(Boolean);

/** A list of entries, each with the named parts as text. */
function entries<K extends string>(v: unknown, ...keys: K[]): Record<K, string>[] {
  return (Array.isArray(v) ? v : []).map(
    (item) => Object.fromEntries(keys.map((k) => [k, text(item?.[k])])) as Record<K, string>,
  );
}

/** One of the allowed words, or an error that stops the build, so a wrong word never reaches the site. */
function oneOf(value: string, allowed: string[], name: string, file: string) {
  if (!value) return "";
  const found = allowed.find((a) => a.toLowerCase() === value.toLowerCase());
  if (!found) throw new Error(`${file}: ${name} is "${value}". It must be one of: ${allowed.join(", ")}.`);
  return found;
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

const existing = (src: string) => (src && publicFileExists(src) ? src : null);

/** The address of a project's file. The front matter may give its name only, such as "clip.mp4". */
const workFile = (slug: string, file: string) =>
  !file || file.startsWith("/") ? file : `/work/${slug}/${file.replace(/^\.\//, "")}`;

/**
 * The body as the site shows it. The design spec ends with "Proof", so it moves to the end
 * when another section, such as "What's next", stands after it. The `proof` rows become its table when the section has no table of its own.
 */
function siteBody(body: string, proof: ProofRow[]) {
  const { intro, sections } = splitSections(body);
  const at = (name: string) => sections.findIndex((s) => s.heading.toLowerCase() === name);
  const inOrder = at("proof") === -1 || at("proof") === sections.length - 1;
  const hasTable = /^\s*\|/m.test(sections[at("proof")]?.text ?? "");
  if (inOrder && (proof.length === 0 || hasTable)) return body;

  const section = at("proof") === -1 ? { heading: "Proof", text: "" } : sections.splice(at("proof"), 1)[0];
  if (proof.length > 0 && !hasTable) {
    const row = (cells: string[]) => `| ${cells.map((c) => c.replace(/\|/g, "/")).join(" | ")} |`;
    const table = [
      row(["Check", "Result", "Measured"]),
      "|---|---|---|",
      ...proof.map((p) => row([p.label, p.value, p.date])),
    ].join("\n");
    section.text = [table, section.text].filter(Boolean).join("\n\n");
  }
  return [intro, ...[...sections, section].map((s) => `## ${s.heading}\n\n${s.text}`)].filter(Boolean).join("\n\n");
}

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
    const base = parseFrontMatter(fs.readFileSync(path.join(dir, file), "utf8"), file);
    const translation = lang === "en" ? null : readText(path.join("case-studies", lang, file));
    const local = translation === null ? null : parseFrontMatter(translation, `${lang}/${file}`);
    const data = { ...base.data, ...local?.data };

    const spec = text(base.data.spec);
    if (spec && spec !== "1") throw new Error(`${file}: the site reads version 1 of the hand-off, and this is ${spec}.`);

    const baseShots = entries(base.data.shots, "file", "show");
    const alts = new Map([...baseShots, ...entries(local?.data.shots, "file", "show")].map((s) => [s.file, s.show]));
    const shots = baseShots
      .map((s) => toImage(workFile(slug, s.file), alts.get(s.file) ?? ""))
      .filter((s): s is Img => s !== null);

    const clipSrc = existing(workFile(slug, text(data.clip)));
    const cover = shots.find((s) => s.src === workFile(slug, text(data.cover))) ?? null;
    const poster = existing(workFile(slug, text(data.poster))) ?? cover?.src;

    const links = entries(data.links, "label", "url");
    const badLink = links.find((l) => !l.label || !/^https:\/\//.test(l.url));
    if (badLink) throw new Error(`${file}: the link "${badLink.label || badLink.url}" needs a label and an https address.`);

    const proof = entries(base.data.proof, "label", "value", "date").filter((p) => p.label && p.value);
    const kind = oneOf(text(base.data.kind), KINDS, "kind", file);
    // A translated sentence is not given the English word.
    const status_word = oneOf(text(base.data.status_word), STATUS_WORDS, "status_word", file);
    const sentence = text(data.status);
    const status =
      !status_word || local?.data.status || sentence.toLowerCase().startsWith(status_word.toLowerCase())
        ? sentence
        : [`${status_word}.`, sentence].filter(Boolean).join(" ");

    return {
      slug,
      title: text(data.title) || slug,
      kind,
      own: kind === "Own product",
      types: texts(data.types),
      categories: texts(base.data.types)
        .map(categoryOf)
        .filter((c): c is Category => c !== null),
      year: text(data.year),
      period: text(data.period),
      one_line: text(data.one_line),
      summary: text(data.summary),
      role: text(data.role),
      stack: texts(data.stack),
      stack_top: texts(data.stack_top || data.stack).slice(0, 6),
      status_word,
      status,
      flow: texts(data.flow).slice(0, 5),
      system: texts(base.data.system).map((line) => {
        const [name, parts = ""] = line.split(" > ");
        return { name: name.trim(), parts: parts.split("|").map((p) => p.trim()).filter(Boolean) };
      }),
      links,
      proof,
      cv_bullets: texts(data.cv_bullets),
      client: text(data.client),
      location: text(data.location),
      keywords: texts(data.keywords),
      assistant: text(data.assistant),
      format: text(data.format) === "phone" ? "phone" : "desktop",
      cover,
      clip: clipSrc && poster ? { src: clipSrc, poster, captions: existing(workFile(slug, text(data.captions))) } : null,
      clip_square: existing(workFile(slug, text(data.clip_square))),
      shots,
      confidential: text(data.confidential) === "true",
      lang: local ? lang : "en",
      body: local?.body || siteBody(base.body, proof),
      handoff: {
        spec,
        exported_at: text(base.data.exported_at),
        commit: text(base.data.commit),
        changes: texts(base.data.changes),
        questions: texts(base.data.questions),
      },
    };
  });
}
