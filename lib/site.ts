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
  /** The photo in the opening. The slot is left out until this file exists in public/. */
  photo: "/images/adonias.jpg",
  /** Used only for link previews (Open Graph). */
  ogImage: "/images/portrait.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/adonias-hibeste",
    github: "https://github.com/Adonias-hibeste",
    /** Add the Upwork profile address here. The Upwork links are left out while this is empty. */
    upwork: "",
  },
} as const;

/** The opening sentences. Draft text from the design spec; the owner must approve it. */
export const opening = {
  statements: [
    "I'm Adonias Hibeste, a full-stack AI developer in Addis Ababa.",
    "I build AI agents, document assistants, and the web and mobile apps around them.",
    "Since 2025 I've built mobile apps with client teams, and AI products of my own.",
  ],
  availability: "Open to remote roles and freelance projects. UTC+3.",
} as const;

/** Each service names the project that shows it. Leave `shownIn` out when no project on the site shows it yet. */
export const services: readonly {
  name: string;
  line: string;
  shownIn?: { label: string; href: string };
}[] = [
  {
    name: "AI agents",
    line: "Agents that use LLM APIs and tool calling to carry out a task.",
  },
  {
    name: "Document assistants",
    line: "Chatbots that answer only from your documents and show where each answer came from.",
    shownIn: { label: "the assistant on this site", href: "/ask" },
  },
  {
    name: "Web apps",
    line: "Next.js apps with sign-in, user roles and a database behind them.",
    shownIn: { label: "Sefere Web Portal", href: "/work/sefere-web" },
  },
  {
    name: "Mobile apps",
    line: "Flutter and React Native apps for iOS and Android, through to App Store release.",
    shownIn: { label: "Sefere Social", href: "/work/sefere-social" },
  },
];

export const howIWork = [
  "I agree the scope in writing before I start.",
  "I share working demos often, not just status messages.",
  "I test AI features against a set of real questions before launch.",
  "I hand over the code in your repository, with a README and notes.",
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

export const assistant = {
  sentence:
    "The assistant on this site answers questions about my work from my CV and project write-ups, as a working sample of the AI chatbots I build.",
  link: "Ask the assistant",
} as const;

export const contact = {
  sentence: "Tell me what you want to build, and I'll reply with how I'd approach it and what I'd need from you.",
} as const;
