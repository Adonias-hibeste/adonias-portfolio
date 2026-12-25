import Image from "next/image";
import Link from "next/link";
import { getCaseStudies, type CaseStudy } from "@/lib/content";
import { Section } from "./Section";

function WorkItem({ study, full, priority }: { study: CaseStudy; full: boolean; priority: boolean }) {
  const meta = ["Own product", study.role, study.year, study.stack.join(", ")].filter(Boolean).join(" · ");
  return (
    <article className={full ? "md:col-span-2" : undefined}>
      {study.image && (
        <Image
          src={study.image.src}
          alt={study.image.alt}
          width={study.image.width}
          height={study.image.height}
          sizes={full ? "(min-width: 70rem) 1072px, 100vw" : "(min-width: 70rem) 524px, (min-width: 48rem) 50vw, 100vw"}
          priority={priority}
          className="shot mb-4 aspect-[16/10] w-full object-cover object-top md:mb-6"
        />
      )}
      <h3 className="project-name">{study.title}</h3>
      {study.result && <p className="secondary measure mt-1">{study.result}</p>}
      <p className="meta mt-2">{meta}</p>
      <p className="mt-3">
        <Link href={`/work/${study.slug}`} className="inline-block py-2">
          Read the case study<span className="sr-only">: {study.title}</span>
        </Link>
      </p>
    </article>
  );
}

/**
 * His own products, from content/case-studies/*.md.
 * The first is full width, the next two share a row. With no files, the section is left out.
 */
export function SelectedWork({ id, priority }: { id: string; priority: boolean }) {
  const studies = getCaseStudies().slice(0, 3);
  if (studies.length === 0) return null;

  return (
    <Section id={id} label="Selected work" wide>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-18">
        {studies.map((study, i) => (
          <WorkItem key={study.slug} study={study} full={i === 0} priority={priority && i === 0} />
        ))}
      </div>
    </Section>
  );
}
