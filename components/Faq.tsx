import { getFaq } from "@/lib/content";
import { Section } from "./Section";

/** Questions clients ask, from content/faq.md. The section is left out until that file exists. */
export function Faq() {
  const faq = getFaq();
  if (faq.length === 0) return null;

  return (
    <Section id="questions" heading="Questions clients ask" split>
      <dl className="rows">
        {faq.map((f) => (
          <div key={f.question}>
            <dt className="card-title">{f.question}</dt>
            <dd className="secondary measure mt-1">
              {f.answer.split(/\n\s*\n/).map((para, i) => (
                <p key={i} className={i ? "mt-2" : undefined}>
                  {para.replace(/\s*\n\s*/g, " ")}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
