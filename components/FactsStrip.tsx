import { facts } from "@/lib/site";

/** The ink band: three facts, label above and value below. One column under 768 px. */
export function FactsStrip() {
  return (
    <section aria-label="Facts" className="band">
      <dl className="page grid gap-6 py-8 md:grid-cols-3 md:gap-8 md:py-12">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="label">{f.label}</dt>
            <dd className="medium mt-1">
              {f.dot && <span className="dot" aria-hidden="true" />}
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
