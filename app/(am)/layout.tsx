import { Noto_Sans_Ethiopic } from "next/font/google";
import { RootShell } from "@/components/RootShell";
import { jetbrains, schibsted } from "@/lib/fonts";
import { siteMetadata, siteViewport } from "@/lib/metadata";
import "../globals.css";

// Schibsted Grotesk has no Amharic letters, so the Amharic pages add a typeface that does.
// It is loaded only on these pages.
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600"],
  variable: "--font-ethiopic",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata = siteMetadata("am");
export const viewport = siteViewport;

/** The Amharic pages, under /am. */
export default function AmharicLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="am" fontClass={`${schibsted.variable} ${jetbrains.variable} ${ethiopic.variable}`}>
      {children}
    </RootShell>
  );
}
