import Link from "next/link";
import { services } from "@/lib/site";
import { getWork } from "@/lib/work";
import { Section } from "./Section";

/** How I can help: the heading on the left, the list on the right. Each item names the project that shows it. */
export function HowICanHelp() {
  const work = getWork().filter((w) => w.href && !w.confidential);

  return (
    <Section id="services" heading="How I can help" split>
      <ul className="rows">
        {services.map((s) => {
          const inCategory = work.filter((w) => w.category === s.category);
          const project =
            inCategory.find((w) => w.slug === s.prefer) ??
            inCategory.find((w) => w.kind === "product") ??
            inCategory[0];
          const shownIn = project ? { label: project.title, href: project.href! } : s.fallback;
          return (
            <li key={s.name}>
              <h3 className="card-title">{s.name}</h3>
              <p className="secondary measure mt-1">{s.line}</p>
              {shownIn && (
                <p className="meta mt-2">
                  Shown in: <Link href={shownIn.href}>{shownIn.label}</Link>
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
