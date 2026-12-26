import Link from "next/link";
import { getClientCards } from "@/lib/work";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

/** Client work: one card for each client, in the words already on the site. */
export function ClientWork({ id, allWorkLink }: { id: string; allWorkLink: boolean }) {
  const cards = getClientCards();
  if (cards.length === 0) return null;

  return (
    <Section id={id} heading="Client work">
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
          <Link href="/work" className="inline-block py-2">
            All work
          </Link>
        </p>
      )}
    </Section>
  );
}
