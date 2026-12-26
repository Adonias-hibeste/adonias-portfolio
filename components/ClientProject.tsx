import Image from "next/image";
import { imageSize } from "@/lib/image-size";
import type { Project } from "@/lib/projects";
import { MetaRow } from "./MetaRow";
import { PageEnd } from "./PageEnd";

/** The short page for a client project: what it was, his role, real screenshots, the problem, what he built. */
export function ClientProject({ project: p, next }: { project: Project; next?: Project }) {
  const shots = p.screenshots
    .map((s) => ({ ...s, size: imageSize(s.src) }))
    .filter((s): s is typeof s & { size: NonNullable<typeof s.size> } => s.size !== null);
  const isPhone = p.format === "phone";

  return (
    <article className="pt-12 md:pt-18">
      <p className="label">Client work</p>
      <h1 className="page-title mt-2">{p.title}</h1>
      <p className="secondary measure mt-4">{p.summary}</p>
      <MetaRow
        items={[
          ["Client", `${p.client}, ${p.location}`],
          ["Role", p.role],
          ["When", p.period],
          ["Status", p.status ?? ""],
        ]}
      />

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
                className={isPhone ? "shot h-auto w-full" : "shot aspect-[16/10] w-full object-cover object-top"}
              />
            </li>
          ))}
        </ul>
      )}

      <div className="prose">
        <h2 className="label">The problem</h2>
        <p>{p.problem}</p>
        <h2 className="label">What I built</h2>
        <ul>
          {p.built.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <h2 className="label">Stack</h2>
        <p>{p.stack.join(", ")}</p>
      </div>

      <PageEnd next={next && { href: `/work/${next.slug}`, title: next.title, label: "Next project" }} />
    </article>
  );
}
