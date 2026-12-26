import { getCaseStudies, type Category, type Img } from "./content";
import { localHref, type Lang } from "./i18n";
import { imageSize } from "./image-size";
import { getProjects, homeClientSlugs } from "./projects";
import { getText } from "./text";

/**
 * Every project on the site in one shape, for the cards, the list on /work and the filters.
 * Products come from content/case-studies/. Client work comes from lib/projects.ts.
 */
export type WorkItem = {
  slug: string;
  title: string;
  kind: "product" | "client";
  /** Label line: type, then "Own product" or the client, then the year. */
  type: string;
  owner: string;
  year: string;
  category: Category | null;
  /** One sentence for a card. */
  result: string;
  /** Two or three sentences for the list on /work. */
  summary: string;
  flow: string[];
  stack: string[];
  /** One wide screenshot, or up to three phone screenshots shown side by side. */
  format: "desktop" | "phone";
  images: Img[];
  confidential: boolean;
  /** Null for a confidential project, which has no page. */
  href: string | null;
};

/** The filters on /work, in the order of the design spec. "All" comes first and is added by the page. */
const categoryKeys: readonly Category[] = ["ai-agents", "document-assistants", "saas", "mobile"];

export function getCategories(lang: Lang = "en"): { key: Category; label: string }[] {
  const labels = getText(lang).ui.categories;
  return categoryKeys.map((key) => ({ key, label: labels[key] }));
}

/** "2026" gives 2026, and "2025–26" gives 2026, so that the list can be sorted newest first. */
function lastYear(year: string) {
  const range = /(\d{2})(\d{2})\s*[–-]\s*(\d{2})\b/.exec(year);
  if (range) return Number(range[1] + range[3]);
  const years = year.match(/\d{4}/g);
  return years ? Math.max(...years.map(Number)) : 0;
}

/** Case study files are written in one language and are shown as written. */
function productItems(lang: Lang): WorkItem[] {
  return getCaseStudies().map((s) => ({
    slug: s.slug,
    title: s.title,
    kind: s.client ? "client" : "product",
    type: s.type,
    owner: s.client || getText(lang).ui.ownProduct,
    year: s.year,
    category: s.category,
    result: s.result,
    summary: s.summary,
    flow: s.flow,
    stack: s.stack,
    format: "desktop",
    images: s.cover ? [s.cover] : [],
    confidential: s.confidential,
    href: s.confidential ? null : localHref(lang, `/work/${s.slug}`),
  }));
}

function clientItems(lang: Lang): WorkItem[] {
  return getProjects(lang).map((p) => {
    const images = p.screenshots
      .slice(0, p.format === "phone" ? 3 : 1)
      .map((s) => {
        const size = imageSize(s.src);
        return size ? { ...s, ...size } : null;
      })
      .filter((s): s is Img => s !== null);
    return {
      slug: p.slug,
      title: p.title,
      kind: "client",
      type: p.type,
      owner: p.clientShort,
      year: p.year,
      category: p.category,
      result: p.summary,
      summary: p.summary,
      flow: [],
      stack: p.stack,
      format: p.format,
      images,
      confidential: false,
      href: localHref(lang, `/work/${p.slug}`),
    };
  });
}

/** Every project, newest first. A case study file takes the place of a client project with the same slug. */
export function getWork(lang: Lang = "en"): WorkItem[] {
  const products = productItems(lang);
  const taken = new Set(products.map((p) => p.slug));
  const all = [...products, ...clientItems(lang).filter((c) => !taken.has(c.slug))];
  return all
    .map((item, index) => ({ item, index }))
    .sort((a, b) => lastYear(b.item.year) - lastYear(a.item.year) || a.index - b.index)
    .map(({ item }) => item);
}

/** Selected work on the home page: the first case study is the featured card, the next two are cards. */
export function getSelectedWork(lang: Lang = "en"): { featured: WorkItem; cards: WorkItem[] } | null {
  const [featured, ...rest] = productItems(lang).filter((p) => !p.confidential && p.kind === "product");
  return featured ? { featured, cards: rest.slice(0, 2) } : null;
}

/** Client work on the home page: one card for each client. */
export function getClientCards(lang: Lang = "en"): WorkItem[] {
  const all = getWork(lang);
  return homeClientSlugs
    .map((slug) => all.find((w) => w.slug === slug && !w.confidential))
    .filter((w): w is WorkItem => w !== undefined);
}

/** The label line of a project: type, then "Own product" or the client, then the year. */
export function labelLine(item: Pick<WorkItem, "type" | "owner" | "year">) {
  return [item.type, item.owner, item.year].filter(Boolean).join(" · ");
}
