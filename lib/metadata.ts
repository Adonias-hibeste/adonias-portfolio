import type { Metadata, Viewport } from "next";
import { localHref, type Lang } from "./i18n";
import { site } from "./site";
import { getText } from "./text";

/** The address of a page in both languages, for search engines. `path` is the English address. */
export function alternates(lang: Lang, path: string): Metadata["alternates"] {
  return {
    canonical: localHref(lang, path),
    languages: { en: path, am: localHref("am", path), "x-default": path },
  };
}

/** The metadata shared by every page of one language. */
export function siteMetadata(lang: Lang): Metadata {
  const t = getText(lang);
  const title = `${site.name} — ${t.role}`;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s · ${site.name}` },
    description: t.description,
    authors: [{ name: site.name, url: site.url }],
    keywords: [
      "Full-Stack AI Developer",
      "AI agent developer",
      "RAG developer",
      "AI integration",
      "Flutter developer",
      "Next.js developer",
      "freelance developer",
      "Adonias Hibeste",
    ],
    openGraph: {
      type: "website",
      locale: lang === "am" ? "am_ET" : "en_US",
      url: localHref(lang, "/"),
      title,
      description: t.description,
      siteName: site.name,
      images: [{ url: site.ogImage, width: 800, height: 1017, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.description,
      images: [site.ogImage],
    },
  };
}

export const siteViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1311" },
  ],
  colorScheme: "light dark",
};
