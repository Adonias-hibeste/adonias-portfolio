import Link from "next/link";
import { localHref, type Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import { getClientCards } from "@/lib/work";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

/** Client work: one card for each client, in the words already on the site. */
export function ClientWork({ id, allWorkLink, lang = "en" }: { id: string; allWorkLink: boolean; lang?: Lang }) {
  const cards = getClientCards(lang);
  if (cards.length === 0) return null;
  const t = getText(lang);

  return (
    <Section id={id} heading={t.ui.clientWork}>
      <ul className="grid gap-6 lg:grid-cols-3">
        {cards.map((item) => (
          <li key={item.slug}>
            <ProjectCard item={item} />
          </li>
        ))}
      </ul>
      {/* The "All work" link sits under Selected work. Until that section exists, it sits here. */}
      {allWorkLink && (
        <p className="mt-6">
          <Link href={localHref(lang, "/work")} className="inline-block py-2">
            {t.ui.allWork}
          </Link>
        </p>
      )}
    </Section>
  );
}
