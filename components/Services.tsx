import Link from "next/link";
import { services } from "@/lib/site";
import { Section } from "./Section";

/** A plain two-column list: the service, one line, and the project that shows it. */
export function Services() {
  return (
    <Section id="services" label="Services">
      <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {services.map((s) => (
          <li key={s.name}>
            <h3 className="project-name">{s.name}</h3>
            <p className="secondary mt-1">{s.line}</p>
            {s.shownIn && (
              <p className="meta mt-2">
                Shown in: <Link href={s.shownIn.href}>{s.shownIn.label}</Link>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
