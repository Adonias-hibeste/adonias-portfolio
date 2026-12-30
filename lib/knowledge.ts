import { getCaseStudies, getFaq, getProfile, getReviews, getUpwork, splitSections, type CaseStudy } from "./content";
import { site } from "./site";
import { homeProductSlugs } from "./work";

/**
 * The assistant's knowledge base. Every fact in it comes from a file in content/:
 * the facts about Adonias from content/profile.md, the projects from content/case-studies/,
 * and the reviews, Upwork facts and client questions from their files when those exist.
 * This file only cuts them into passages and adds search words.
 * The assistant may only answer from these passages.
 */
export type Chunk = {
  id: string;
  source: string;
  title: string;
  text: string;
  /** What a visitor reads when the model gives no answer in time. Without it, `text` is shown. */
  short?: string;
  /** Extra search words that point to this chunk. */
  keywords?: string[];
  /** Where a visitor can check this source. */
  href?: string;
};

/** Where each passage of content/profile.md comes from, and the words that should find it. */
const PROFILE: Record<string, { source: string; keywords: string[] }> = {
  overview: { source: "CV", keywords: ["who", "about", "introduce", "summary", "background", "adonias"] },
  title: { source: "CV", keywords: ["title", "titled", "senior", "junior", "architect", "lead", "principal", "expert", "level", "seniority", "position"] },
  shipped: {
    source: "CV · Experience",
    keywords: ["shipped", "built", "projects", "portfolio", "work", "products", "done", "made"],
  },
  ai: {
    source: "CV · Skills",
    keywords: ["ai", "agent", "agents", "rag", "llm", "llms", "chatbot", "gpt", "claude", "openai", "gemini", "openrouter", "vector", "pgvector", "embeddings", "prompt", "machine", "learning", "ml", "automation", "assistant"],
  },
  stack: {
    source: "CV · Skills",
    keywords: ["stack", "tech", "technologies", "skills", "languages", "typescript", "javascript", "node", "nodejs", "express", "backend", "api", "supabase", "postgres", "postgresql", "database", "docker", "git", "tools", "frameworks"],
  },
  mobile: {
    source: "CV · Skills",
    keywords: ["mobile", "flutter", "dart", "ios", "android", "react", "native", "swift", "app", "apps", "store", "riverpod", "bloc", "cross-platform"],
  },
  web: {
    source: "Project write-ups",
    keywords: ["web", "website", "fullstack", "full-stack", "frontend", "next", "nextjs", "react", "saas", "dashboard", "portal"],
  },
  realtime: {
    source: "CV · Experience",
    keywords: ["firebase", "chat", "realtime", "real-time", "video", "calling", "webrtc", "messaging", "sse", "websockets"],
  },
  location: {
    source: "CV",
    keywords: ["time", "zone", "timezone", "hours", "where", "located", "location", "based", "country", "ethiopia", "addis", "overlap", "remote"],
  },
  availability: {
    source: "Contact",
    keywords: ["available", "availability", "hire", "hiring", "free", "start", "open", "freelance", "contract", "full-time", "fulltime", "job", "role", "work", "together"],
  },
  pricing: {
    source: "Contact",
    keywords: ["rate", "rates", "price", "pricing", "cost", "budget", "charge", "hourly", "fee", "quote", "expensive", "cheap"],
  },
  education: {
    source: "CV · Education",
    keywords: ["education", "degree", "university", "study", "studied", "school", "graduate", "bsc", "engineering", "college"],
  },
  contact: {
    source: "Contact",
    keywords: ["contact", "email", "reach", "talk", "meeting", "linkedin", "github", "message", "call"],
  },
  process: {
    source: "How he works",
    keywords: ["process", "workflow", "communicate", "communication", "approach", "method", "testing", "tests", "evals", "handover", "deliver", "work with", "clients", "collaborate", "updates", "scope"],
  },
  tools: {
    source: "CV",
    keywords: ["cursor", "copilot", "vibe", "ai-assisted", "coding", "tools", "productivity", "speed", "fast"],
  },
  dopebase: { source: "CV · Experience", keywords: ["dopebase", "template", "templates", "romania", "support"] },
  experience: {
    source: "CV · Experience",
    keywords: ["experience", "history", "jobs", "employers", "companies", "career", "timeline", "years", "worked", "before", "previous", "past", "where"],
  },
};

/** Markdown as plain text, for the search and for the model. A table row becomes "first cell: second cell." */
function plain(markdown: string) {
  return markdown
    .split(/\r?\n/)
    .filter((line) => !/^\s*\|[\s:|-]+\|\s*$/.test(line))
    .map((line) => {
      const row = /^\s*\|(.+)\|\s*$/.exec(line);
      if (row) return `${row[1].split("|").map((c) => c.trim()).join(": ")}.`;
      const item = /^\s*[-*]\s+(.+)$/.exec(line);
      return item ? `${item[1].replace(/[.;]$/, "")}.` : line;
    })
    .join("\n")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#*_`>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const words = (text: string) => text.toLowerCase().split(/[^a-z0-9+.]+/).filter((w) => w.length > 2);

// A confidential project is never described to the assistant.
const studies = getCaseStudies().filter((s) => !s.confidential);

/** The owner's products, in the order of the home page. */
export const ownProducts: CaseStudy[] = studies
  .filter((s) => s.own)
  .sort((a, b) => homeProductSlugs.indexOf(a.slug) - homeProductSlugs.indexOf(b.slug));

const list = (items: CaseStudy[]) => items.map((s) => [`${s.title}: ${s.summary}`, s.status && `Status: ${s.status}`].filter(Boolean).join(" ")).join(" ");

/** The general passages name his own products too, so that "What has he built?" covers them. */
const additions: Record<string, string> = {
  shipped: ownProducts.length > 0 ? ` He also built these products of his own: ${list(ownProducts)}` : "",
  ai: ownProducts.some((s) => s.categories.includes("ai-agents"))
    ? ` His own AI products: ${list(ownProducts.filter((s) => s.categories.includes("ai-agents")))}`
    : "",
};

/** The CV passages link to the CV, the contact passages to the contact section, and the rest to the work list. */
function baseHref(source: string) {
  if (source.startsWith("CV")) return site.cv;
  if (source === "Contact") return "/#contact";
  if (source === "Project write-ups") return "/work";
  return undefined;
}

/** The summary of the reviews in content/profile.md is the short answer of the reviews passage, not a passage of its own. */
const REVIEWS = "reviews";

const profileChunks: Chunk[] = getProfile().filter((p) => p.id !== REVIEWS).map((p) => {
  const { source, keywords } = PROFILE[p.id] ?? { source: "CV", keywords: words(p.title) };
  return { ...p, text: p.text + (additions[p.id] ?? ""), source, keywords, href: baseHref(source) };
});

/** Words visitors use for a section, besides the words of its heading. */
const SECTION_WORDS: Record<string, string[]> = {
  "What's next": ["finished", "unfinished", "missing", "live", "users", "customers", "limits", "ready", "status", "roadmap", "launch"],
  Proof: ["tested", "tests", "results", "numbers"],
};

/** A short case study is one passage. A long one has a passage for its facts and one for each section. */
const SHORT = 1000;

const studyChunks: Chunk[] = studies.flatMap((s) => {
  const source = `${s.title} case study`;
  const href = `/work/${s.slug}`;
  const name = [...words(s.title), s.slug];
  const owner = s.own ? "his own product" : [s.client || s.kind, s.location].filter(Boolean).join(", ");
  const facts = [
    `${s.title} (${owner}).`,
    s.role && `Role: ${s.role}${s.role.endsWith(".") ? "" : "."}`,
    `When: ${s.period || s.year}.`,
    `Type: ${s.types.join(", ")}.`,
    s.summary,
    s.status && `Status: ${s.status}${s.status.endsWith(".") ? "" : "."}`,
    s.flow.length > 0 && `How it works: ${s.flow.join(", then ")}.`,
    s.system.length > 0 && `Parts of the system: ${s.system.map((l) => `${l.name}: ${l.parts.join(", ")}`).join("; ")}.`,
    s.stack.length > 0 && `Stack: ${s.stack.join(", ")}.`,
    s.links.map((l) => `${l.label}: ${l.url}`).join(" "),
    s.own && s.links.length === 0 && "The demo is shown on request.",
  ]
    .filter(Boolean)
    .join(" ");
  const sections = splitSections(s.body).sections.filter((section) => section.text);
  const asText = sections.map((section) => `${section.heading}: ${plain(section.text)}`);
  // The name counts double here, so "What is SalesVal?" finds the facts and not one of the sections.
  const first = { id: `project-${s.slug}`, source, title: s.title, href, keywords: [...name, ...name, "stack", "use", ...s.keywords] };

  if (asText.join(" ").length <= SHORT) return [{ ...first, text: `${facts} ${asText.join(" ")}` }];
  return [
    { ...first, text: facts },
    ...sections.map((section, i) => ({
      id: `project-${s.slug}-${i + 1}`,
      source,
      title: `${s.title}: ${section.heading}`,
      text: `${s.title}, ${section.heading}. ${plain(section.text)}`,
      keywords: [...name, ...words(section.heading), ...(SECTION_WORDS[section.heading] ?? [])],
      href,
    })),
  ];
});

/**
 * A client may write what they were looking for, such as "a Senior Architect", or name the job that way.
 * That is not a title of Adonias, so the assistant never reads it: the sentence, or the name of the job, is left out.
 * The pictures on the page show every review whole.
 */
const TITLE = /\b(senior|architect|lead|principal|expert)\b/i;
const withoutTitles = (quote: string) =>
  quote
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => (TITLE.test(sentence) ? "[…]" : sentence))
    .join(" ");

/**
 * Upwork facts and reviews, only from content/upwork.json and content/reviews.json.
 * Until those files exist, the assistant says that reviews are not on the site yet.
 */
function reviewsChunk(): Chunk[] {
  const upwork = getUpwork();
  const reviews = getReviews();
  const parts = [
    upwork && upwork.facts.length > 0 ? `On Upwork: ${upwork.facts.join(", ")}.` : "",
    ...reviews.map(
      (r) => `"${withoutTitles(r.quote.replace(/\*\*/g, ""))}" ${[r.name, TITLE.test(r.role) ? "" : r.role].filter(Boolean).join(", ")} (${r.source}, ${r.date}).`,
    ),
  ].filter(Boolean);
  return [
    {
      id: REVIEWS,
      source: parts.length > 0 ? "Upwork and client reviews" : "Contact",
      title: "Client reviews",
      text:
        parts.length > 0
          ? parts.join(" ")
          : `Client reviews are not on this site yet. To ask about past clients or references, email ${site.email}.`,
      short: reviews.length > 0 ? getProfile().find((p) => p.id === REVIEWS)?.text : undefined,
      keywords: ["review", "reviews", "rating", "testimonial", "testimonials", "feedback", "stars", "upwork", "clients", "say", "reputation"],
      href: parts.length > 0 ? "/#proof" : "/#contact",
    },
  ];
}

/** The questions clients ask, from content/faq.md. */
const faqChunks: Chunk[] = getFaq().map((f, i) => ({
  id: `faq-${i + 1}`,
  source: "Questions clients ask",
  title: f.question,
  text: `${f.question} ${plain(f.answer)}`,
  keywords: words(f.question),
  href: "/#questions",
}));

export const knowledge: Chunk[] = [...profileChunks, ...studyChunks, ...reviewsChunk(), ...faqChunks];
