import type { Lang } from "./i18n";
import { projectsAm } from "./projects.am";

/**
 * Client work, in the words already on the site. Newest first.
 * Each project has a page at /work/<slug> and a row on /work.
 */
export type Project = {
  slug: string;
  title: string;
  /** The first part of the label line, such as "Mobile app". */
  type: string;
  /** The filter on /work that shows this project. Null: it shows under "All" only. */
  category: "ai-agents" | "document-assistants" | "saas" | "mobile" | null;
  client: string;
  /** The client's name as it appears in the label line. */
  clientShort: string;
  location: string;
  role: string;
  period: string;
  year: string;
  /** Only when there is a plain fact to state, such as a store release. */
  status?: string;
  /** "phone" screenshots are tall; "desktop" screenshots are wide. */
  format: "phone" | "desktop";
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  cover: string;
  screenshots: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "hababond",
    title: "Hababond",
    type: "Mobile app",
    category: "mobile",
    client: "Hababond Inc.",
    clientShort: "Hababond Inc.",
    location: "Toronto, Canada",
    role: "Mobile App Developer, full-time",
    period: "Jul – Nov 2026",
    year: "2026",
    format: "phone",
    summary:
      "Worked on the iOS and Android apps of a social and dating platform built on Firebase: real-time chat and video calling, plus stability and performance work.",
    problem:
      "A growing social and dating platform needed reliable real-time features and a stable app on both iOS and Android.",
    built: [
      "Worked on the iOS and Android apps of the dating platform",
      "Real-time chat and video calling",
      "Map-based discovery and in-app purchases",
      "Face verification with ML Kit to reduce fake profiles",
      "Improved app stability and performance",
      "Kept a large set of third-party libraries up to date",
    ],
    stack: ["Flutter", "Firebase", "BLoC", "WebRTC", "Google Maps", "ML Kit", "In-App Purchases"],
    cover: "/projects/hababondlite/home_discovery.jpg",
    screenshots: [
      { src: "/projects/hababondlite/home_discovery.jpg", alt: "Hababond discovery home screen" },
      { src: "/projects/hababondlite/swipe_card.png", alt: "Hababond profile card with swipe actions" },
      { src: "/projects/hababondlite/matches.png", alt: "Hababond matches list" },
      { src: "/projects/hababondlite/filters.png", alt: "Hababond discovery filters" },
      { src: "/projects/hababondlite/account.png", alt: "Hababond account screen" },
    ],
  },
  {
    slug: "hababond-social",
    title: "Hababond Social",
    type: "Mobile app",
    category: "mobile",
    client: "Hababond Inc.",
    clientShort: "Hababond Inc.",
    location: "Toronto, Canada",
    role: "Mobile App Developer, full-time",
    period: "Jul – Nov 2026",
    year: "2026",
    format: "phone",
    summary:
      "A social media and marketplace app with feeds, listings, real-time messaging and chat about items for sale.",
    problem:
      "Users wanted social feeds and a marketplace in one app, with messaging tied to the items they were buying and selling.",
    built: [
      "Worked on a 9-module, feature-first Flutter app",
      "Social feeds and user profiles",
      "Marketplace listings and product pages",
      "Real-time messaging and item chat",
    ],
    stack: ["Flutter", "Provider", "REST API", "WebSockets"],
    cover: "/projects/hababond-social/feed.png",
    screenshots: [
      { src: "/projects/hababond-social/feed.png", alt: "Hababond Social feed" },
      { src: "/projects/hababond-social/marketplace.png", alt: "Hababond Social marketplace listings" },
      { src: "/projects/hababond-social/product_detail.png", alt: "Hababond Social product page" },
      { src: "/projects/hababond-social/messages.png", alt: "Hababond Social messages list" },
      { src: "/projects/hababond-social/profile.png", alt: "Hababond Social user profile" },
    ],
  },
  {
    slug: "doulado",
    title: "Doulado",
    type: "Mobile app",
    category: "mobile",
    client: "Doulado",
    clientShort: "Doulado",
    location: "Wyoming, USA",
    role: "Flutter Developer, full-time",
    period: "Mar – Jul 2026",
    year: "2026",
    format: "phone",
    summary:
      "Moved a clinical practice management web platform to a cross-platform Flutter app, with modules for scheduling, clinical notes, invoicing, secure chat and telehealth video.",
    problem:
      "Doulas and birth workers were managing clients, scheduling, invoicing, chat and telehealth across separate tools, which took time away from their clients.",
    built: [
      "Moved the web platform to a cross-platform Flutter app",
      "11 feature modules in a feature-first structure",
      "Scheduling, clinical notes with rich text, and invoicing",
      "Secure real-time chat over Server-Sent Events",
      "Telehealth video sessions",
      "Worked across the Node.js, Express and PostgreSQL backend that powers the app",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Dio", "Freezed", "SSE", "Flutter Quill", "Node.js", "Express", "PostgreSQL"],
    cover: "/projects/doulado/doulado_dashboard.jpg",
    screenshots: [
      { src: "/projects/doulado/doulado_dashboard.jpg", alt: "Doulado dashboard screen" },
      { src: "/projects/doulado/doulado_profile.jpg", alt: "Doulado client profile screen" },
      { src: "/projects/doulado/doulado_chat.jpg", alt: "Doulado secure chat screen" },
      { src: "/projects/doulado/doulado_settings.jpg", alt: "Doulado settings screen" },
    ],
  },
  {
    slug: "sefere-social",
    title: "Sefere Social",
    type: "Mobile app",
    category: "mobile",
    client: "Sefere (individual client)",
    clientShort: "Sefere",
    location: "USA",
    role: "Flutter Developer, contract",
    period: "Dec 2025 – Mar 2026",
    year: "2025–26",
    status: "Released on the iOS App Store",
    format: "phone",
    summary:
      "A social networking app for the Ethiopian and Habesha community in the US. I took it from concept to release on the iOS App Store.",
    problem:
      "The Ethiopian and Habesha community in the US had no dedicated place to meet people, find community events and discover local services.",
    built: [
      "Built the app in Flutter, from concept to release on the iOS App Store (v1)",
      "Real-time chat between members",
      "Location-based discovery of people nearby",
      "Community events and a services directory",
      "In-app purchases",
      "Face verification with Google ML Kit, so members know profiles are real",
      "Firebase backend for auth, data and notifications",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Provider", "RxDart", "Geolocator", "Google ML Kit"],
    cover: "/projects/sefere-social/swipe.png",
    screenshots: [
      { src: "/projects/sefere-social/swipe.png", alt: "Sefere Social profile card with swipe actions" },
      { src: "/projects/sefere-social/events.png", alt: "Sefere Social community events list" },
      { src: "/projects/sefere-social/services.png", alt: "Sefere Social services directory" },
      { src: "/projects/sefere-social/network.png", alt: "Sefere Social network screen" },
      { src: "/projects/sefere-social/chat.png", alt: "Sefere Social chat conversation" },
    ],
  },
  {
    slug: "sefere-web",
    title: "Sefere Web Portal",
    type: "Web app",
    category: null,
    client: "Sefere (individual client)",
    clientShort: "Sefere",
    location: "USA",
    role: "Full-Stack Developer",
    period: "Dec 2025 – Mar 2026",
    year: "2025–26",
    format: "desktop",
    summary:
      "A multi-role web portal for the Sefere platform with dashboards for admins, organizers, professionals and advertisers, in English and Amharic.",
    problem:
      "Admins and organizers on the Sefere network needed a desktop command centre to manage verifications, events, analytics and ads.",
    built: [
      "Multi-role Next.js portal: admin, organizer, professional and advertiser",
      "Role-based sign-in with Firebase Auth",
      "Firestore security rules and Cloud Functions",
      "English and Amharic support",
      "Deployed on Vercel",
    ],
    stack: ["Next.js", "React", "TypeScript", "Firebase Auth", "Firestore", "Cloud Functions", "Tailwind CSS"],
    cover: "/projects/sefere-web/hero_en.png",
    screenshots: [
      { src: "/projects/sefere-web/hero_en.png", alt: "Sefere Web Portal home page in English" },
      { src: "/projects/sefere-web/hero_am.png", alt: "Sefere Web Portal home page in Amharic" },
      { src: "/projects/sefere-web/discover.png", alt: "Sefere Web Portal discover section" },
      { src: "/projects/sefere-web/features.png", alt: "Sefere Web Portal features section" },
      { src: "/projects/sefere-web/portal_selection.png", alt: "Sefere Web Portal screen for choosing a portal by role" },
    ],
  },
  {
    slug: "sefere-theme-studio",
    title: "Sefere Theme Studio",
    type: "Web app",
    category: null,
    client: "Sefere (individual client)",
    clientShort: "Sefere",
    location: "USA",
    role: "Frontend Developer",
    period: "Dec 2025 – Mar 2026",
    year: "2025–26",
    format: "desktop",
    summary:
      "A visual theme editor that previews colour, type, layout and motion changes live, and exports design tokens for the Sefere mobile and web apps.",
    problem:
      "Keeping design tokens consistent across the Sefere mobile and web apps was manual and error-prone.",
    built: [
      "Live-preview editor for colours, typography, layout and motion",
      "Theme presets",
      "Export and import of design tokens",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    cover: "/projects/sefere-theme-studio/colors.png",
    screenshots: [
      { src: "/projects/sefere-theme-studio/colors.png", alt: "Sefere Theme Studio colour editor" },
      { src: "/projects/sefere-theme-studio/typography.png", alt: "Sefere Theme Studio typography editor" },
      { src: "/projects/sefere-theme-studio/layout.png", alt: "Sefere Theme Studio layout editor" },
      { src: "/projects/sefere-theme-studio/motion.png", alt: "Sefere Theme Studio motion editor" },
      { src: "/projects/sefere-theme-studio/presets.png", alt: "Sefere Theme Studio theme presets" },
    ],
  },
];

/** The three client cards on the home page, one for each client, in the order of the design spec. */
export const homeClientSlugs = ["sefere-social", "doulado", "hababond"] as const;

/** Every client project in a language. The Amharic text is in lib/projects.am.ts. */
export function getProjects(lang: Lang = "en"): Project[] {
  if (lang === "en") return projects;
  return projects.map((p) => {
    const { alts = [], ...text } = projectsAm[p.slug] ?? {};
    return {
      ...p,
      ...text,
      screenshots: p.screenshots.map((s, i) => ({ ...s, alt: alts[i] ?? s.alt })),
    };
  });
}

export function getProject(slug: string, lang: Lang = "en") {
  return getProjects(lang).find((p) => p.slug === slug);
}
