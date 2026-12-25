import { education, experience } from "@/lib/site";
import { Section } from "./Section";

/** Rows: dates, role, company, place. Education is the last row. */
export function Experience() {
  return (
    <Section id="experience" label="Experience and education">
      <ul className="rows">
        {[...experience, ...education].map((e) => (
          <li
            key={`${e.company}-${e.period}`}
            className="grid gap-x-6 gap-y-1 md:grid-cols-[10rem_minmax(0,1fr)_13rem] md:items-baseline"
          >
            <span className="meta">{e.period}</span>
            <div className="grid gap-x-6 gap-y-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-baseline">
              <span className="project-name">{e.role}</span>
              <span className="secondary">{e.company}</span>
            </div>
            <span className="meta">{e.place}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
