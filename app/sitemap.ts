import type { MetadataRoute } from "next";
import { getCaseStudies } from "@/lib/content";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const slugs = new Set([...getCaseStudies().map((s) => s.slug), ...projects.map((p) => p.slug)]);
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/ask`, lastModified: now, priority: 0.6 },
    ...[...slugs].map((slug) => ({ url: `${site.url}/work/${slug}`, lastModified: now, priority: 0.7 })),
  ];
}
