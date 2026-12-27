import { splitSections } from "@/lib/content";
import { Markdown } from "./Markdown";

/** The Status section in two columns: each "### " heading in it, such as "Live now" and "Not yet", is one column. */
export function StatusColumns({ children }: { children: string }) {
  const { intro, sections } = splitSections(children, "###");
  if (sections.length < 2) return <Markdown className="mt-4">{children}</Markdown>;
  return (
    <>
      <Markdown className="mt-4">{intro}</Markdown>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {sections.map((s) => (
          <div key={s.heading} className="card">
            <h3 className="card-title">{s.heading}</h3>
            <Markdown className="mt-3">{s.text}</Markdown>
          </div>
        ))}
      </div>
    </>
  );
}
