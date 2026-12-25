import fs from "node:fs";
import path from "node:path";
import { imageSize, publicFileExists, type Size } from "./image-size";
import { site } from "./site";

/**
 * Content the owner supplies as files. Each loader returns null or an empty list
 * when the file is missing, and the page leaves that slot or section out.
 * Nothing here ever returns a placeholder.
 */

const contentDir = path.join(process.cwd(), "content");

/** The photo in the opening: public/images/adonias.jpg. */
export function getPhoto(): ({ src: string } & Size) | null {
  if (!publicFileExists(site.photo)) return null;
  const size = imageSize(site.photo);
  return size ? { src: site.photo, ...size } : null;
}

export type Review = { quote: string; who: string; when: string };

/** Reviews: content/reviews.json, a list of { "quote", "who", "when" }. */
export function getReviews(): Review[] {
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(path.join(contentDir, "reviews.json"), "utf8"));
  } catch {
    return [];
  }
  if (!Array.isArray(raw)) return [];
  const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return raw
    .map((r) => ({ quote: text(r?.quote), who: text(r?.who), when: text(r?.when) }))
    .filter((r) => r.quote && r.who && r.when);
}

export type CaseStudy = {
  slug: string;
  title: string;
  /** One sentence that leads with the result. */
  result: string;
  role: string;
  year: string;
  stack: string[];
  status: string;
  image: ({ src: string; alt: string } & Size) | null;
  /** A 60 to 90 second clip, shown in place of the main image when present. */
  clip: string | null;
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

    const size = data.image && publicFileExists(data.image) ? imageSize(data.image) : null;
    const alt = data.imageAlt ?? "";

    return {
      slug,
      title: title || slug,
      result: data.result ?? "",
      role: data.role ?? "",
      year: data.year ?? "",
      stack: parseList(data.stack),
      status: data.status ?? "",
      // An image is shown only when the file exists and has alt text written for it.
      image: size && alt ? { src: data.image, alt, ...size } : null,
      clip: data.clip && publicFileExists(data.clip) ? data.clip : null,
      order: Number.isFinite(Number(data.order)) && data.order !== undefined ? Number(data.order) : 999,
      body,
    };
  });

  return studies.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getCaseStudy(slug: string) {
  return getCaseStudies().find((s) => s.slug === slug);
}
