export const site = {
  name: "Adonias Hibeste",
  role: "Full-Stack AI Developer",
  description:
    "Full-Stack AI Developer building AI agents, RAG chatbots and AI-powered web and mobile apps. Shipped products for clients in the US, Canada and Romania.",
  city: "Addis Ababa",
  location: "Addis Ababa, Ethiopia",
  timezone: "UTC+3",
  email: "adonias.software.developer@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adonias-hibeste.vercel.app",
  cv: "/cv/Adonias_Hibeste_CV.pdf",
  /** The photo in the opening. The opening is one column when this file is not in public/. */
  photo: "/images/adonias.jpg",
  /** The small round photo in the title bar of the assistant. */
  avatar: "/images/adonias-avatar.jpg",
  /** The picture in link previews (Open Graph): the same photo. Its size is written in lib/metadata.ts. */
  ogImage: "/images/adonias.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/adonias-hibeste",
    github: "https://github.com/Adonias-hibeste",
    /** A page where a visitor can book a call. The "Book a call" button is shown only when this is set. */
    booking: "",
  },
} as const;

/** The header links. Each one goes to a section of the home page. */
export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

/** The opening. Draft text from the design spec; the owner must approve it. */
export const opening = {
  headline: "I build AI agents and the apps around them.",
  lead: "Full-stack AI developer. Three products of my own built and tested, and mobile apps built with four client teams.",
  primary: { label: "Tell me about your project", href: "#contact" },
  secondary: { label: "See my work", href: "/#work" },
} as const;

/**
 * The facts band: label above, value below.
 * A fact with `links` shows those links in place of a value.
 */
export const facts: readonly {
  label: string;
  value?: string;
  dot?: boolean;
  links?: readonly { label: string; href: string }[];
}[] = [
  { label: "Availability", value: "Now", dot: true },
  { label: "I build", value: "AI agents · Document assistants · Web and mobile apps" },
  { label: "Location", value: "Addis Ababa · UTC+3 · Remote" },
  { label: "Client teams", value: "United States · Canada · Romania" },
  { label: "Education", value: "BSc, Electrical and Computer Engineering" },
  {
    label: "Profile",
    links: [
      { label: "CV (PDF)", href: site.cv },
      { label: "LinkedIn", href: site.links.linkedin },
      { label: "GitHub", href: site.links.github },
    ],
  },
];

/**
 * How I can help. "Shown in" is worked out from the projects on the site:
 * the first project in `category`, or `fallback` when there is none yet.
 * With neither, the "Shown in" line is left out.
 */
export const services: readonly {
  name: string;
  line: string;
  category: "ai-agents" | "document-assistants" | "saas" | "mobile";
  /** The project to name first when it is on the site. */
  prefer?: string;
  fallback?: { label: string; href: string };
}[] = [
  {
    name: "AI chat agents (WhatsApp, Telegram, web)",
    line: "Agents that use LLM APIs and tool calling to carry out a task.",
    category: "ai-agents",
  },
  {
    name: "Document assistants that answer from your own files",
    line: "Chatbots that answer only from your documents and show where each answer came from.",
    category: "document-assistants",
    fallback: { label: "Ask this site", href: "/#ask" },
  },
  {
    name: "AI web apps and SaaS",
    line: "Next.js apps with sign-in, user roles and a database behind them.",
    category: "saas",
  },
  {
    name: "Mobile apps (Flutter, React Native)",
    line: "Apps for iOS and Android, through to App Store release.",
    category: "mobile",
    prefer: "sefere-social",
  },
];

/** The assistant on the home page. */
export const assistant = {
  intro:
    "I built this assistant the way I build them for clients. It answers questions about my work, only from my CV and project write-ups, and it shows where each answer came from.",
  name: "Portfolio assistant",
  scope: "Answers only from my CV and project write-ups",
  greeting:
    "Hello. Ask me about Adonias's projects, skills, experience or availability. When the answer is not in his CV or project write-ups, I say so and do not guess.",
  suggestions: ["What has he shipped?", "Does he build AI agents?", "Is he available?"],
  placeholder: "Ask a question about my work",
  privacy: "Please don't enter personal or confidential details. Your messages are sent to the model provider to write the answer.",
  builtWith: "Built with Next.js, a keyword search over my CV and project write-ups, and a language model.",
} as const;

/** About: three short paragraphs, condensed from the text already on the site. The owner must approve them. */
export const about = [
  "I'm a full-stack AI developer in Addis Ababa. I build AI agents, document assistants, and the web and mobile apps around them.",
  "I've freelanced since August 2025, with client teams in the US, Canada and Romania. Mobile is my longest-running skill, and I took a Flutter app from concept to release on the iOS App Store.",
  "I work remotely from UTC+3, which overlaps a full working day with Europe. I build with AI coding tools such as Claude Code and Cursor, and I review, test and take responsibility for all the code I ship.",
] as const;

export const experience = [
  {
    period: "Jul – Nov 2026",
    role: "Mobile App Developer, full-time",
    company: "Hababond Inc.",
    place: "Remote · Toronto, Canada",
  },
  {
    period: "Mar – Jul 2026",
    role: "Flutter Developer, full-time",
    company: "Doulado",
    place: "Remote · Wyoming, USA",
  },
  {
    period: "Dec 2025 – Mar 2026",
    role: "Flutter Developer, contract",
    company: "Sefere",
    place: "Remote · USA",
  },
  {
    period: "Aug – Dec 2025",
    role: "Mobile App Developer & Support, contract",
    company: "Dopebase",
    place: "Remote · Romania",
  },
] as const;

export const education = [
  {
    period: "Graduated Jun 2025",
    role: "BSc, Electrical and Computer Engineering",
    company: "Arba Minch University",
    place: "Ethiopia",
  },
] as const;

export const contact = {
  heading: "Let's talk",
  sentence: "Tell me what you want to build, and I'll reply with how I'd approach it and what I'd need from you.",
  formNote: "Your details are used only to reply to you.",
  /** What a useful first message covers. */
  helps: ["What the product should do", "Who will use it", "When you need it"],
} as const;
