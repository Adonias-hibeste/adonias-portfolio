import Image from "next/image";
import type { CaseStudy as Study } from "@/lib/content";
import { Markdown } from "./Markdown";
import { MetaRow } from "./MetaRow";
import { PageEnd } from "./PageEnd";

/**
 * A product case study, in the order set by section 8 of the design spec:
 * title, one-line result, meta row, main image or clip, the written sections,
 * then a link to the next case study and to Contact.
 */
export function CaseStudy({ study, next }: { study: Study; next?: Study }) {
  const hasStackSection = /^#{1,3}\s+stack\b/im.test(study.body);

  return (
    <article className="pt-12 md:pt-18">
      <p className="label">Own product</p>
      <h1 className="page-title mt-2">{study.title}</h1>
      {study.result && <p className="secondary measure mt-4">{study.result}</p>}
      <MetaRow
        items={[
          ["Role", study.role],
          ["Year", study.year],
          ["Stack", study.stack.join(", ")],
          ["Status", study.status],
        ]}
      />

      {study.clip ? (
        <video
          controls
          preload="metadata"
          playsInline
          poster={study.image?.src}
          aria-label={study.image?.alt ?? `${study.title} demo clip`}
          className="shot mt-12 aspect-[16/10] w-full"
        >
          <source src={study.clip} />
        </video>
      ) : (
        study.image && (
          <Image
            src={study.image.src}
            alt={study.image.alt}
            width={study.image.width}
            height={study.image.height}
            sizes="(min-width: 73rem) 1120px, 100vw"
            priority
            className="shot mt-12 aspect-[16/10] w-full object-cover object-top"
          />
        )
      )}

      <Markdown>{study.body}</Markdown>

      {!hasStackSection && study.stack.length > 0 && (
        <section className="prose">
          <h2 className="label">Stack</h2>
          <p>{study.stack.join(", ")}</p>
        </section>
      )}

      <PageEnd next={next && { href: `/work/${next.slug}`, title: next.title, label: "Next case study" }} />
    </article>
  );
}
