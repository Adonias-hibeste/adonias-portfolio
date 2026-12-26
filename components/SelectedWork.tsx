import Link from "next/link";
import { localHref, type Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import { getSelectedWork } from "@/lib/work";
import { FeaturedCard, ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

/**
 * Selected work: the owner's products, the first as the featured card. The list is in lib/work.ts.
 * The section is left out while none of them has a file in content/case-studies/.
 */
export function SelectedWork({ id, lang = "en" }: { id: string; lang?: Lang }) {
  const selected = getSelectedWork(lang);
  if (!selected) return null;
  const t = getText(lang);

  return (
    <Section id={id} heading={t.ui.selectedWork}>
      <FeaturedCard item={selected.featured} />
      {selected.cards.length > 0 && (
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {selected.cards.map((item) => (
            <li key={item.slug}>
              <ProjectCard item={item} />
            </li>
          ))}
        </ul>
      )}
      <p className="mt-6">
        <Link href={localHref(lang, "/work")} className="inline-block py-2">
          {t.ui.allWork}
        </Link>
      </p>
    </Section>
  );
}
