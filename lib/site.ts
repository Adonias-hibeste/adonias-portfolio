export const site = {
  name: "Adonias Hibeste",
  role: "Full-Stack AI Developer",
  tagline: "I build AI agents and the apps around them.",
  description:
    "Full-Stack AI Developer building AI agents, RAG chatbots and AI-powered web and mobile apps. Shipped products for clients in the US, Canada and Romania.",
  location: "Addis Ababa, Ethiopia",
  timezone: "UTC+3",
  email: "adonias.software.developer@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adonias-portfolio.vercel.app",
  cv: "/cv/Adonias_Hibeste_CV.pdf",
  portrait: "/images/portrait.jpg",
  avatar: "/images/avatar.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/adonias-hibeste",
    github: "https://github.com/Adonias-hibeste",
  },
} as const;

export const stats = [
  { value: "4", label: "client products" },
  { value: "iOS", label: "app released on App Store" },
  { value: "5★", label: "Upwork reviews" },
  { value: "UTC+3", label: "Addis Ababa" },
] as const;

export const stack = [
  "TypeScript",
  "Node.js",
  "Express",
  "OpenAI",
  "Claude",
  "Gemini",
  "OpenRouter",
  "pgvector",
  "Supabase",
  "PostgreSQL",
  "Firebase",
  "Flutter",
  "React Native",
  "Swift",
  "Docker",
  "Git",
] as const;

export const experience = [
  {
    period: "Jul – Nov 2026",
    title: "Mobile App Developer",
    company: "Hababond Inc.",
    meta: "Full-time · Remote, Toronto, Canada",
  },
  {
    period: "Mar – Jul 2026",
    title: "Flutter Developer",
    company: "Doulado",
    meta: "Full-time · Remote, Wyoming, USA",
  },
  {
    period: "Dec 2025 – Mar 2026",
    title: "Flutter Developer",
    company: "Sefere",
    meta: "Contract · Remote, USA",
  },
  {
    period: "Aug – Dec 2025",
    title: "Mobile App Developer & Support",
    company: "Dopebase",
    meta: "Contract · Remote, Romania",
  },
] as const;

export const workProcess = [
  {
    title: "Scope in writing",
    body: "Before I start, you get a short plan: what I'll build, what's out of scope and when you'll see it.",
    icon: "clipboard",
  },
  {
    title: "Working demos",
    body: "You see real, running progress often, not just status messages.",
    icon: "play",
  },
  {
    title: "AI that's tested",
    body: "AI features get a test set of real questions, so we know they answer correctly before launch.",
    icon: "check",
  },
  {
    title: "Clean handover",
    body: "Code in your repo, a README and notes, so your team can keep going without me.",
    icon: "book",
  },
] as const;

export const reviews = [
  { image: "/testimonials/testimonial_1.png", project: "Dating app", date: "Mar – Apr 2026", width: 1024, height: 330 },
  { image: "/testimonials/testimonial_3.png", project: "Social media app", date: "Jan – Feb 2026", width: 1024, height: 330 },
  { image: "/testimonials/testimonial_4.png", project: "Flutter migration", date: "Apr 2026", width: 1024, height: 229 },
  { image: "/testimonials/testimonial_2.png", project: "Delivery app", date: "Dec 2025", width: 1024, height: 325 },
  { image: "/testimonials/testimonial_5.png", project: "Senior mobile app developer", date: "Nov – Dec 2025", width: 1024, height: 283 },
] as const;
