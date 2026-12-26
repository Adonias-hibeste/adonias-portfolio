import type { MetadataRoute } from "next";
import { langs, localHref } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getWork } from "@/lib/work";

/** Every page, in both languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/work", priority: 0.8 },
    ...getWork()
      .filter((w) => w.href !== null)
      .map((w) => ({ path: w.href!, priority: 0.7 })),
  ];
  return pages.flatMap(({ path, priority }) =>
    langs.map((lang) => {
      const href = localHref(lang, path);
      return { url: `${site.url}${href === "/" ? "" : href}`, lastModified: now, priority };
    }),
  );
}
