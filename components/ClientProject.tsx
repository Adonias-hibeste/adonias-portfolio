import Image from "next/image";
import { imageSize } from "@/lib/image-size";
import type { Project } from "@/lib/projects";
import { CaseSection } from "./CaseSection";
import { MetaRow } from "./MetaRow";
import { PageBand } from "./PageBand";
import { PageEnd } from "./PageEnd";

/**
 * The page for a client project, in the same order as a case study.
 * The sections that the existing site text does not cover are left out.
 */
export function ClientProject({ project: p, next }: { project: Project; next?: { href: string; title: string } }) {
  const shots = p.screenshots
    .map((s) => ({ ...s, size: imageSize(s.src) }))
    .filter((s): s is typeof s & { size: NonNullable<typeof s.size> } => s.size !== null);
  const isPhone = p.format === "phone";

  return (
    <article>
      <PageBand>
        <p className="meta">{[p.type, p.clientShort, p.year].join(" · ")}</p>
        <h1 className="page-title mt-2">{p.title}</h1>
        <p className="lead measure mt-4">{p.summary}</p>
        <MetaRow
          items={[
            ["Role", p.role],
            ["Year", p.period],
            ["Stack", p.stack.join(", ")],
            ["Status", p.status ?? ""],
          ]}
        />
      </PageBand>

      <div className="page">

      {shots.length > 0 && (
        <ul
          aria-label="Screenshots"
          className={
            isPhone
              ? "mt-12 grid grid-cols-2 items-start gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5"
              : "mt-12 grid items-start gap-4 md:grid-cols-2 md:gap-6"
          }
        >
          {shots.map((s, i) => (
            <li key={s.src} className={!isPhone && i === 0 ? "md:col-span-2" : undefined}>
              <Image
                src={s.src}
                alt={s.alt}
                width={s.size.width}
                height={s.size.height}
                sizes={
                  isPhone
                    ? "(min-width: 73rem) 205px, (min-width: 64rem) 20vw, (min-width: 30rem) 33vw, 50vw"
                    : i === 0
                      ? "(min-width: 73rem) 1120px, 100vw"
                      : "(min-width: 73rem) 548px, (min-width: 48rem) 50vw, 100vw"
                }
                priority={i === 0}
                className={isPhone ? "shot h-auto w-full" : "shot aspect-[16/10] h-auto w-full object-cover object-top"}
              />
            </li>
          ))}
        </ul>
      )}

      <CaseSection heading="The problem">
        <div className="prose mt-4">
          <p>{p.problem}</p>
        </div>
      </CaseSection>
      <CaseSection heading="What I built">
        <div className="prose mt-4">
          <ul>
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </CaseSection>
      <CaseSection heading="Stack">
        <div className="prose mt-4">
          <p>{p.stack.join(", ")}</p>
        </div>
      </CaseSection>

      <PageEnd next={next} />
      </div>
    </article>
  );
}
