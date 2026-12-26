/** The languages of the site. English lives at the root and Amharic under /am. */
export type Lang = "en" | "am";

export const langs: readonly Lang[] = ["en", "am"];

/** Each language's own name, for the language switch. */
export const langName: Record<Lang, string> = { en: "English", am: "አማርኛ" };

/**
 * The address of a page of this site in a language.
 * Files, links to a place on the current page and links to other sites are returned as they are.
 */
export function localHref(lang: Lang, href: string): string {
  if (lang === "en" || !href.startsWith("/") || /^\/(cv|images|projects|work\/[^/]+\/[^/]+\.)/.test(href)) return href;
  if (href === "/") return "/am";
  return href.startsWith("/#") ? `/am${href.slice(1)}` : `/am${href}`;
}

/** The same page in the other language. */
export function otherLangPath(pathname: string): { lang: Lang; href: string } {
  if (pathname === "/am" || pathname.startsWith("/am/")) return { lang: "en", href: pathname.slice(3) || "/" };
  return { lang: "am", href: pathname === "/" ? "/am" : `/am${pathname}` };
}

/** Puts values into a sentence: fill("Showing {n} of {m}", { n: 2, m: 6 }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}
