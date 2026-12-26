import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getWork } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/work`, lastModified: now, priority: 0.8 },
    ...getWork()
      .filter((w) => w.href !== null)
      .map((w) => ({ url: `${site.url}${w.href}`, lastModified: now, priority: 0.7 })),
  ];
}
