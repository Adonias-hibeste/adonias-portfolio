import Link from "next/link";
import { getSelectedWork } from "@/lib/work";
import { FeaturedCard, ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

/**
 * Selected work: the first product case study as the featured card, then the next two as cards.
 * The section is left out until there is a case study in content/case-studies/.
 */
export function SelectedWork({ id }: { id: string }) {
  const selected = getSelectedWork();
  if (!selected) return null;

  return (
    <Section id={id} heading="Selected work">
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
        <Link href="/work" className="inline-block py-2">
          All work
        </Link>
      </p>
    </Section>
  );
}
