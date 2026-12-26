import { getCaseStudies, getFaq, getReviews, getUpwork, splitSections } from "./content";
import { projects } from "./projects";
import { experience, site } from "./site";

/**
 * The assistant's knowledge base. The facts about Adonias come from his CV.
 * The projects are only the ones on this site: the case studies in content/case-studies/
 * and the client projects in lib/projects.ts. Reviews, Upwork facts and the client
 * questions are added only when their files exist in content/.
 * The assistant may only answer from these chunks.
 */
export type Chunk = {
  id: string;
  source: string;
  title: string;
  text: string;
  /** Extra search words that point to this chunk. */
  keywords?: string[];
  /** Where a visitor can check this source. */
  href?: string;
};

const base: Chunk[] = [
  {
    id: "overview",
    source: "CV",
    title: "Who Adonias is",
    text: `Adonias Hibeste is a ${site.role} based in ${site.location} (${site.timezone}). He builds AI agents, RAG chatbots and AI-powered web and mobile apps. He has been freelancing since August 2025 and has shipped products for clients in the US, Canada and Romania, including a Flutter app released on the iOS App Store.`,
    keywords: ["who", "about", "introduce", "summary", "background", "adonias"],
  },
  {
    id: "shipped",
    source: "CV · Experience",
    title: "What he has shipped",
    text: "Four client products since August 2025: Sefere Social (released on the iOS App Store), Doulado's move from a web platform to a Flutter app, the iOS and Android apps at Hababond in Toronto, and app templates and support for Dopebase. For Sefere he also built a multi-role web portal and a visual theme editor.",
    keywords: ["shipped", "built", "projects", "portfolio", "work", "products", "done", "made"],
  },
  {
    id: "ai",
    source: "CV · Skills",
    title: "AI work and skills",
    text: "He builds AI agents, RAG (retrieval-augmented generation) chatbots and AI features using LLM APIs from OpenAI, Anthropic Claude, Google Gemini and OpenRouter, with tool calling, prompt design and vector search with pgvector. This assistant is one example: it retrieves passages from his CV and project write-ups and answers only from them.",
    keywords: ["ai", "agent", "agents", "rag", "llm", "llms", "chatbot", "gpt", "claude", "openai", "gemini", "openrouter", "vector", "pgvector", "embeddings", "prompt", "machine", "learning", "ml", "automation", "assistant"],
  },
  {
    id: "stack",
    source: "CV · Skills",
    title: "Tech stack",
    text: "AI: AI agents, tool calling, RAG, vector search (pgvector), LLM APIs (OpenAI, Anthropic Claude, Google Gemini, OpenRouter), chatbot development, prompt design. Backend: TypeScript, JavaScript, Node.js, Express, REST APIs, Server-Sent Events, Gmail API. Data: Supabase, PostgreSQL, Firebase. Mobile: React Native, Flutter, Dart, Swift, Riverpod, App Store Connect, Google Play Console. Tools: Git, Docker, Claude Code, Cursor.",
    keywords: ["stack", "tech", "technologies", "skills", "languages", "typescript", "javascript", "node", "nodejs", "express", "backend", "api", "supabase", "postgres", "postgresql", "database", "docker", "git", "tools", "frameworks"],
  },
  {
    id: "mobile",
    source: "CV · Skills",
    title: "Mobile development",
    text: "Mobile is his longest-running skill: Flutter, Dart, React Native and Swift, with Riverpod, BLoC and Provider for state management, and App Store Connect and Google Play Console for releases. He released Sefere Social on the iOS App Store and worked on iOS and Android apps at Doulado and Hababond.",
    keywords: ["mobile", "flutter", "dart", "ios", "android", "react", "native", "swift", "app", "apps", "store", "riverpod", "bloc", "cross-platform"],
  },
  {
    id: "web",
    source: "Project write-ups",
    title: "Web and full-stack work",
    text: "On the web he built the Sefere Web Portal, a multi-role Next.js app with Firebase Auth, Firestore security rules, Cloud Functions and English and Amharic support, and Sefere Theme Studio, a Next.js visual theme editor. On the backend he works with TypeScript, Node.js, Express, REST APIs and Server-Sent Events.",
    keywords: ["web", "website", "fullstack", "full-stack", "frontend", "next", "nextjs", "react", "saas", "dashboard", "portal"],
  },
  {
    id: "realtime",
    source: "CV · Experience",
    title: "Firebase, real-time chat and video",
    text: "He built real-time chat on Firebase for Sefere Social, and worked on real-time chat and video calling at Hababond. At Doulado he built secure chat over Server-Sent Events and telehealth video sessions.",
    keywords: ["firebase", "chat", "realtime", "real-time", "video", "calling", "webrtc", "messaging", "sse", "websockets"],
  },
  {
    id: "location",
    source: "CV",
    title: "Location and time zone",
    text: "He lives in Addis Ababa, Ethiopia (UTC+3), which overlaps a full working day with Europe. He has worked remotely full-time for teams in the US and Canada.",
    keywords: ["time", "zone", "timezone", "hours", "where", "located", "location", "based", "country", "ethiopia", "addis", "overlap", "remote"],
  },
  {
    id: "availability",
    source: "Contact",
    title: "Availability",
    text: `Yes, he is open to new projects: AI agents, RAG, and full-stack web or mobile apps, freelance or contract. Email ${site.email} with a short description of what you want to build.`,
    keywords: ["available", "availability", "hire", "hiring", "free", "start", "open", "freelance", "contract", "full-time", "fulltime", "job", "role", "work", "together"],
  },
  {
    id: "pricing",
    source: "Contact",
    title: "Pricing",
    text: `Pricing depends on the scope of the project. Send a short description of what you want to build to ${site.email} and he will reply with how he'd approach it and an estimate.`,
    keywords: ["rate", "rates", "price", "pricing", "cost", "budget", "charge", "hourly", "fee", "quote", "expensive", "cheap"],
  },
  {
    id: "education",
    source: "CV · Education",
    title: "Education",
    text: "BSc in Electrical and Computer Engineering from Arba Minch University, Ethiopia, graduated June 2025.",
    keywords: ["education", "degree", "university", "study", "studied", "school", "graduate", "bsc", "engineering", "college"],
  },
  {
    id: "contact",
    source: "Contact",
    title: "How to contact him",
    text: `Use the form in the Contact section of this site, or email ${site.email}. He is also on LinkedIn (linkedin.com/in/adonias-hibeste) and GitHub (github.com/Adonias-hibeste).`,
    keywords: ["contact", "email", "reach", "talk", "meeting", "linkedin", "github", "message", "call"],
  },
  {
    id: "process",
    source: "How he works",
    title: "How he works",
    text: "He agrees the scope in writing before starting, shares working demos often, tests AI features against a set of real questions before launch, and hands over code in your repository with a README and notes.",
    keywords: ["process", "workflow", "communicate", "communication", "approach", "method", "testing", "tests", "evals", "handover", "deliver", "work with", "clients", "collaborate", "updates", "scope"],
  },
  {
    id: "tools",
    source: "CV",
    title: "AI coding tools",
    text: "He builds fast with AI coding tools such as Claude Code and Cursor, and he reviews, tests and takes responsibility for all code he ships.",
    keywords: ["cursor", "copilot", "vibe", "ai-assisted", "coding", "tools", "productivity", "speed", "fast"],
  },
  {
    id: "dopebase",
    source: "CV · Experience",
    title: "Dopebase",
    text: "At Dopebase (Romania), August to December 2025, he maintained and updated commercial mobile app templates in Flutter, React Native and Swift, fixed bugs, replaced deprecated code and answered developers' technical questions.",
    keywords: ["dopebase", "template", "templates", "romania", "support"],
  },
];

const experienceChunk: Chunk = {
  id: "experience",
  source: "CV · Experience",
  title: "Work history",
  text:
    "Work history: " +
    experience.map((e) => `${e.role} at ${e.company}, ${e.period} (${e.place})`).join("; ") +
    ".",
  keywords: ["experience", "history", "jobs", "employers", "companies", "career", "timeline", "years", "worked", "before", "previous", "past", "where"],
};

const projectKeywords: Record<string, string[]> = {
  "sefere-social": ["sefere", "social", "habesha", "ethiopian", "community", "app store", "dating", "events", "face", "verification", "ml kit"],
  doulado: ["doulado", "doula", "doulas", "clinical", "health", "healthcare", "telehealth", "medical", "migration", "web to mobile", "backend", "node", "express", "postgresql"],
  hababond: ["hababond", "dating", "toronto", "canada", "video", "calling", "face", "verification", "ml kit"],
  "hababond-social": ["marketplace", "feeds", "listings", "social media"],
  "sefere-web": ["sefere", "portal", "web", "admin", "multi-role", "amharic", "nextjs", "next.js"],
  "sefere-theme-studio": ["theme", "studio", "design", "tokens", "editor"],
};

/** Markdown as plain text, for the search and for the model. */
function plain(markdown: string) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#*_`>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const words = (text: string) => text.toLowerCase().split(/[^a-z0-9+.]+/).filter((w) => w.length > 2);

// A confidential project is never described to the assistant.
const studies = getCaseStudies().filter((s) => !s.confidential);
const studySlugs = new Set(studies.map((s) => s.slug));

/** One passage for the facts of a case study, and one for each of its written sections. */
const studyChunks: Chunk[] = studies.flatMap((s) => {
  const source = `${s.title} case study`;
  const keywords = [...words(s.title), ...words(s.type), s.slug];
  const facts = [
    `${s.title} (${s.client || "own product"}${s.year ? `, ${s.year}` : ""}).`,
    s.type && `Type: ${s.type}.`,
    s.result,
    s.summary !== s.result ? s.summary : "",
    s.role && `Role: ${s.role}.`,
    s.status && `Status: ${s.status}.`,
    s.flow.length > 0 && `How it works: ${s.flow.join(", then ")}.`,
    s.stack.length > 0 && `Stack: ${s.stack.join(", ")}.`,
  ]
    .filter(Boolean)
    .join(" ");
  const { sections } = splitSections(s.body);
  return [
    { id: `project-${s.slug}`, source, title: s.title, text: facts, keywords, href: `/work/${s.slug}` },
    ...sections
      .filter((section) => section.text)
      .map((section, i) => ({
        id: `project-${s.slug}-${i + 1}`,
        source,
        title: `${s.title}: ${section.heading}`,
        text: `${s.title}, ${section.heading}. ${plain(section.text).slice(0, 1200)}`,
        keywords: [...keywords, ...words(section.heading)],
        href: `/work/${s.slug}`,
      })),
  ];
});

// A case study file takes the place of a client project with the same slug.
const projectChunks: Chunk[] = projects
  .filter((p) => !studySlugs.has(p.slug))
  .map((p) => ({
    id: `project-${p.slug}`,
    source: `${p.title} case study`,
    title: p.title,
    text: `${p.title} (${p.client}, ${p.location}). Role: ${p.role}, ${p.period}. ${p.summary} Problem: ${p.problem} What he built: ${p.built.join("; ")}. Stack: ${p.stack.join(", ")}.`,
    keywords: projectKeywords[p.slug] ?? [],
    href: `/work/${p.slug}`,
  }));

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
      (r) => `"${r.quote.replace(/\*\*/g, "")}" ${[r.name, r.role].filter(Boolean).join(", ")} (${r.source}, ${r.date}).`,
    ),
  ].filter(Boolean);
  return [
    {
      id: "reviews",
      source: parts.length > 0 ? "Upwork and client reviews" : "Contact",
      title: "Client reviews",
      text:
        parts.length > 0
          ? parts.join(" ")
          : `Client reviews are not on this site yet. To ask about past clients or references, email ${site.email}.`,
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

/** The CV passages link to the CV, the contact passages to the contact section, and the rest to the work list. */
function baseHref(source: string) {
  if (source.startsWith("CV")) return site.cv;
  if (source === "Contact") return "/#contact";
  if (source === "Project write-ups") return "/work";
  return undefined;
}

export const knowledge: Chunk[] = [
  ...[...base, experienceChunk].map((c) => ({ ...c, href: baseHref(c.source) })),
  ...studyChunks,
  ...projectChunks,
  ...reviewsChunk(),
  ...faqChunks,
];
