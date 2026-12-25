import Link from "next/link";
import { projects } from "@/lib/projects";
import { Section } from "./Section";

/** Plain rows: year, project, what it was, his role. Each project links to a short page. */
export function ClientWork({ id, wide }: { id: string; wide: boolean }) {
  return (
    <Section id={id} label="Client work" wide={wide}>
      <ul className="rows">
        {projects.map((p) => (
          <li
            key={p.slug}
            className="grid gap-x-6 gap-y-1 md:grid-cols-[6rem_minmax(0,1fr)_15rem] md:items-baseline"
          >
            <span className="meta">{p.year}</span>
            <div className="grid gap-x-6 gap-y-1 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-baseline">
              <Link href={`/work/${p.slug}`} className="project-name justify-self-start">
                {p.title}
              </Link>
              <span className="secondary">{p.what}</span>
            </div>
            <span className="meta">{p.role}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
