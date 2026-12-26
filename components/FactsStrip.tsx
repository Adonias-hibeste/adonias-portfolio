import type { Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";

/**
 * The facts band: six facts, label above and value below.
 * Three columns from 768 px, two from 480 px, one below that.
 */
export function FactsStrip({ lang = "en" }: { lang?: Lang }) {
  const t = getText(lang);
  return (
    <section aria-label={t.ui.factsLabel} className="band">
      <dl className="page grid gap-x-8 gap-y-6 pt-8 sm:grid-cols-2 md:grid-cols-3 md:gap-y-8 md:pt-12">
        {t.facts.map((f) => (
          <div key={f.label}>
            <dt className="label">{f.label}</dt>
            <dd className="medium mt-1">
              {f.dot && <span className="dot" aria-hidden="true" />}
              {f.value}
              {f.links && (
                <ul className="flex flex-wrap gap-x-4">
                  {f.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="inline-block py-1"
                        {...(l.href.startsWith("http") ? { rel: "noopener noreferrer" } : {})}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
