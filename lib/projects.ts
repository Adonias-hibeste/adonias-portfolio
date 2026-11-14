export type Project = {
  slug: string;
  title: string;
  client: string;
  location: string;
  role: string;
  period: string;
  badge: string;
  /** "phone" screenshots are tall; "desktop" screenshots are wide. */
  format: "phone" | "desktop";
  tint: string;
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  cover: string;
  screenshots: string[];
};

export const projects: Project[] = [
  {
    slug: "sefere-social",
    title: "Sefere Social",
    client: "Sefere (individual client)",
    location: "USA",
    role: "Flutter Developer, contract",
    period: "Dec 2025 – Mar 2026",
    badge: "Released on iOS App Store",
    format: "phone",
    tint: "245,158,11",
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
      "/projects/sefere-social/swipe.png",
      "/projects/sefere-social/events.png",
      "/projects/sefere-social/services.png",
      "/projects/sefere-social/network.png",
      "/projects/sefere-social/chat.png",
    ],
  },
  {
    slug: "doulado",
    title: "Doulado",
    client: "Doulado",
    location: "Wyoming, USA",
    role: "Flutter Developer, full-time",
    period: "Mar – Jul 2026",
    badge: "Web → Mobile",
    format: "phone",
    tint: "129,140,248",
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
      "/projects/doulado/doulado_dashboard.jpg",
      "/projects/doulado/doulado_profile.jpg",
      "/projects/doulado/doulado_chat.jpg",
      "/projects/doulado/doulado_settings.jpg",
    ],
  },
  {
    slug: "hababond",
    title: "Hababond",
    client: "Hababond Inc.",
    location: "Toronto, Canada",
    role: "Mobile App Developer, full-time",
    period: "Jul – Nov 2026",
    badge: "iOS · Android",
    format: "phone",
    tint: "96,165,250",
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
      "/projects/hababondlite/home_discovery.jpg",
      "/projects/hababondlite/swipe_card.png",
      "/projects/hababondlite/matches.png",
      "/projects/hababondlite/filters.png",
      "/projects/hababondlite/account.png",
    ],
  },
  {
    slug: "hababond-social",
    title: "Hababond Social",
    client: "Hababond Inc.",
    location: "Toronto, Canada",
    role: "Mobile App Developer, full-time",
    period: "Jul – Nov 2026",
    badge: "Social + Marketplace",
    format: "phone",
    tint: "52,211,153",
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
      "/projects/hababond-social/feed.png",
      "/projects/hababond-social/marketplace.png",
      "/projects/hababond-social/product_detail.png",
      "/projects/hababond-social/messages.png",
      "/projects/hababond-social/profile.png",
    ],
  },
  {
    slug: "sefere-web",
    title: "Sefere Web Portal",
    client: "Sefere (individual client)",
    location: "USA",
    role: "Full-Stack Developer",
    period: "Dec 2025 – Mar 2026",
    badge: "Web · Multi-role",
    format: "desktop",
    tint: "245,158,11",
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
      "/projects/sefere-web/hero_en.png",
      "/projects/sefere-web/hero_am.png",
      "/projects/sefere-web/discover.png",
      "/projects/sefere-web/features.png",
      "/projects/sefere-web/portal_selection.png",
    ],
  },
  {
    slug: "sefere-theme-studio",
    title: "Sefere Theme Studio",
    client: "Sefere (individual client)",
    location: "USA",
    role: "Frontend Developer",
    period: "Dec 2025 – Mar 2026",
    badge: "Design tool",
    format: "desktop",
    tint: "244,114,182",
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
      "/projects/sefere-theme-studio/colors.png",
      "/projects/sefere-theme-studio/typography.png",
      "/projects/sefere-theme-studio/layout.png",
      "/projects/sefere-theme-studio/motion.png",
      "/projects/sefere-theme-studio/presets.png",
    ],
  },
];

export const featuredSlug = "sefere-social";
export const homeGridSlugs = ["doulado", "hababond"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
