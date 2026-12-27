import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getText } from "@/lib/text";
import { Section } from "./Section";

/** About: three short paragraphs, then experience (with what was delivered) and education as plain rows, then the CV link. */
export function About({ lang = "en" }: { lang?: Lang }) {
  const t = getText(lang);
  return (
    <Section id="about" heading={t.ui.about}>
      <div className="measure">
        {t.about.map((para, i) => (
          <p key={i} className={i ? "mt-4" : undefined}>
            {para}
          </p>
        ))}
      </div>

      <h3 className="label mt-12">{t.ui.experienceEducation}</h3>
      <ul className="rows mt-4">
        {[...t.experience, ...t.education].map((e) => (
          <li
            key={`${e.company}-${e.period}`}
            className="grid gap-x-6 gap-y-1 md:grid-cols-[10rem_minmax(0,1fr)_13rem] md:items-baseline"
          >
            {e.period ? <span className="meta">{e.period}</span> : <span aria-hidden="true" className="hidden md:block" />}
            <div className="grid gap-x-6 gap-y-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-baseline">
              <span className="card-title">{e.role}</span>
              <span className="secondary">{e.company}</span>
              {e.delivered && <p className="secondary measure lg:col-span-2">{e.delivered}</p>}
            </div>
            <span className="meta">{e.place}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6">
        <a href={site.cv} className="inline-block py-2">
          {t.ui.downloadCv}
        </a>
      </p>
    </Section>
  );
}
