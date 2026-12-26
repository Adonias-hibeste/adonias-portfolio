import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";

// next/font downloads the files at build time and serves them from this site.
export const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-schibsted",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

// Only for real code or command text inside case studies, so it is not preloaded.
export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});
