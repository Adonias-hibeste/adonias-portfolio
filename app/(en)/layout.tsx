import { RootShell } from "@/components/RootShell";
import { jetbrains, schibsted } from "@/lib/fonts";
import { siteMetadata, siteViewport } from "@/lib/metadata";
import "../globals.css";

export const metadata = siteMetadata("en");
export const viewport = siteViewport;

/** The English pages. Amharic has its own layout in app/(am), so that each page says which language it is in. */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="en" fontClass={`${schibsted.variable} ${jetbrains.variable}`}>
      {children}
    </RootShell>
  );
}
