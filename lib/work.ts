import { categoryOf, getCaseStudies, type CaseStudy, type Category, type Img } from "./content";
import { localHref, type Lang } from "./i18n";
import { getText } from "./text";

/**
 * Every project on the site in one shape, for the cards, the list on /work and the filters.
 * All of them come from content/case-studies/.
 */
export type WorkItem = {
  slug: string;
  title: string;
  kind: "product" | "client";
  /** Label line: types, then "Own product" or the client, then the year. */
  type: string;
  owner: string;
  year: string;
  categories: Category[];
  /** The page description: `one_line`, or the summary when there is none. */
  description: string;
  summary: string;
  flow: string[];
  /** Up to six technologies. The full list is on the case study. */
  stack: string[];
  /** One wide screenshot, or up to three phone screenshots shown side by side. */
  format: "desktop" | "phone";
  images: Img[];
  confidential: boolean;
  /** Null for a confidential project, which has no page. */
  href: string | null;
  /** The language the project is written in. It can differ from the language of the page. */
  lang: Lang;
};

/** Selected work on the home page: the first is the featured card, the others are cards. */
export const homeProductSlugs = ["salesval", "applyvue", "ethioparts"];
/** Client work on the home page: one card for each client. */
export const homeClientSlugs = ["sefere-social", "doulado", "hababond"];

/** The filters on /work, in the order of the design spec. "All" comes first and is added by the page. */
const categoryKeys: readonly Category[] = ["ai-agents", "document-assistants", "saas", "mobile"];

export function getCategories(lang: Lang = "en"): { key: Category; label: string }[] {
  const labels = getText(lang).ui.categories;
  return categoryKeys.map((key) => ({ key, label: labels[key] }));
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/**
 * When the work ended, as a number that sorts. "Mar – Jul 2026" ends in July 2026.
 * A project with only a year is still being worked on, so it counts to the end of that year.
 */
function endDate(study: CaseStudy) {
  const text = study.period || study.year;
  const year = Math.max(0, ...(text.match(/\d{4}/g) ?? []).map(Number));
  const month = text.toLowerCase().match(/[a-z]{3,}/g)?.at(-1)?.slice(0, 3);
  const index = month ? MONTHS.indexOf(month) : -1;
  return year * 12 + (index === -1 ? 11 : index);
}

/** The label line of a project: types, then "Own product" or the client, then the year. */
export function studyLabel(study: CaseStudy, lang: Lang) {
  const { ui } = getText(lang);
  return {
    type: study.types.map((t) => (categoryOf(t) ? ui.categories[categoryOf(t)!] : t)).join(", "),
    // "Sefere (individual client)" is "Sefere" here.
    owner: study.own ? ui.ownProduct : study.client.replace(/\s*\(.*\)$/, "") || study.kind,
    year: study.year,
  };
}

function toItem(s: CaseStudy, lang: Lang): WorkItem {
  return {
    slug: s.slug,
    title: s.title,
    kind: s.own ? "product" : "client",
    ...studyLabel(s, lang),
    categories: s.categories,
    description: s.one_line || s.summary,
    summary: s.summary,
    flow: s.flow,
    stack: s.stack_top,
    format: s.format,
    images: s.format === "phone" ? s.shots.slice(0, 3) : s.cover ? [s.cover] : [],
    confidential: s.confidential,
    href: s.confidential ? null : localHref(lang, `/work/${s.slug}`),
    lang: s.lang,
  };
}

/** Every project, newest first. Projects of the same date keep the order of the home page, then the file name. */
export function getWork(lang: Lang = "en"): WorkItem[] {
  // The dates are read from the English files, which every project has.
  const ends = new Map(getCaseStudies("en").map((s) => [s.slug, endDate(s)]));
  const place = (slug: string) => {
    const i = [...homeProductSlugs, ...homeClientSlugs].indexOf(slug);
    return i === -1 ? 99 : i;
  };
  return getCaseStudies(lang)
    .sort((a, b) => ends.get(b.slug)! - ends.get(a.slug)! || place(a.slug) - place(b.slug) || a.slug.localeCompare(b.slug))
    .map((s) => toItem(s, lang));
}

function pick(slugs: string[], lang: Lang): WorkItem[] {
  const all = getWork(lang);
  return slugs
    .map((slug) => all.find((w) => w.slug === slug && !w.confidential))
    .filter((w): w is WorkItem => w !== undefined);
}

export function getSelectedWork(lang: Lang = "en"): { featured: WorkItem; cards: WorkItem[] } | null {
  const [featured, ...cards] = pick(homeProductSlugs, lang);
  return featured ? { featured, cards } : null;
}

export const getClientCards = (lang: Lang = "en") => pick(homeClientSlugs, lang);

export function labelLine(item: Pick<WorkItem, "type" | "owner" | "year">) {
  return [item.type, item.owner, item.year].filter(Boolean).join(" · ");
}
