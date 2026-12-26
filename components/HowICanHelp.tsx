import Link from "next/link";
import { localHref, type Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import { getWork } from "@/lib/work";
import { Section } from "./Section";

/** How I can help: the heading on the left, the list on the right. Each item names the project that shows it. */
export function HowICanHelp({ lang = "en" }: { lang?: Lang }) {
  const t = getText(lang);
  const work = getWork(lang).filter((w) => w.href && !w.confidential);

  return (
    <Section id="services" heading={t.ui.services} split>
      <ul className="rows">
        {t.services.map((s) => {
          const inCategory = work.filter((w) => w.categories.includes(s.category));
          const project =
            inCategory.find((w) => w.slug === s.prefer) ??
            inCategory.find((w) => w.kind === "product") ??
            inCategory[0];
          const shownIn = project
            ? { label: project.title, href: project.href! }
            : s.fallback && { label: s.fallback.label, href: localHref(lang, s.fallback.href) };
          return (
            <li key={s.name}>
              <h3 className="card-title">{s.name}</h3>
              <p className="secondary measure mt-1">{s.line}</p>
              {shownIn && (
                <p className="meta mt-2">
                  {t.ui.shownIn} <Link href={shownIn.href}>{shownIn.label}</Link>
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
