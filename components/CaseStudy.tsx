import Image from "next/image";
import { splitSections, type CaseStudy as Study } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import { CaseSection } from "./CaseSection";
import { Flow } from "./Flow";
import { Markdown } from "./Markdown";
import { MetaRow } from "./MetaRow";
import { PageBand } from "./PageBand";
import { PageEnd } from "./PageEnd";

const is = (heading: string, name: RegExp) => name.test(heading.trim());

/**
 * A case study from content/case-studies/, in the order set by section 10 of the design spec:
 * label line, title, one-line result, meta row, the video or the cover image, the written sections
 * (the flow line sits under "How it works"), then the links to the next case study and to Contact.
 */
export function CaseStudy({
  study,
  next,
  lang = "en",
}: {
  study: Study;
  next?: { href: string; title: string };
  lang?: Lang;
}) {
  const { ui } = getText(lang);
  const { intro, sections } = splitSections(study.body);

  // "How it works" always shows the flow line. When the file has no such heading,
  // the section is added after "What I built".
  const hasHow = sections.some((s) => is(s.heading, /^how it works/i));
  const ordered = [...sections];
  if (!hasHow && study.flow.length > 0) {
    const after = ordered.findIndex((s) => is(s.heading, /^what i built/i));
    ordered.splice(after === -1 ? Math.min(ordered.length, 2) : after + 1, 0, { heading: "How it works", text: "" });
  }
  if (!ordered.some((s) => is(s.heading, /^stack$/i)) && study.stack.length > 0) {
    ordered.push({ heading: "Stack", text: study.stack.join(", ") });
  }

  return (
    <article>
      <PageBand>
        <p className="meta">{[study.type, study.client || ui.ownProduct, study.year].filter(Boolean).join(" · ")}</p>
        <h1 className="page-title mt-2">{study.title}</h1>
        {study.result && <p className="lead measure mt-4">{study.result}</p>}
        <MetaRow
          items={[
            [ui.role, study.role],
            [ui.year, study.year],
            [ui.stack, study.stack.join(", ")],
            [ui.status, study.status],
          ]}
        />
      </PageBand>

      <div className="page">

      {study.clip && study.cover ? (
        <video
          controls
          preload="none"
          playsInline
          poster={study.cover.src}
          width={1920}
          height={1080}
          aria-label={`${study.title} demo video`}
          className="shot mt-12 aspect-[16/9] h-auto w-full object-cover"
        >
          <source src={study.clip.src} type="video/mp4" />
          {study.clip.captions && (
            <track kind="captions" src={study.clip.captions} srcLang="en" label="English" default />
          )}
        </video>
      ) : (
        study.cover && (
          <Image
            src={study.cover.src}
            alt={study.cover.alt}
            width={study.cover.width}
            height={study.cover.height}
            sizes="(min-width: 73rem) 1120px, 100vw"
            priority
            className="shot mt-12 aspect-[16/10] h-auto w-full object-cover object-top"
          />
        )
      )}

      <Markdown className="mt-12">{intro}</Markdown>

      {ordered.map((s) => (
        <CaseSection key={s.heading} heading={s.heading}>
          {is(s.heading, /^how it works/i) && <Flow steps={study.flow} large className="mt-6" />}
          <Markdown className="mt-4">{s.text}</Markdown>
        </CaseSection>
      ))}

      <PageEnd next={next} lang={lang} />
      </div>
    </article>
  );
}
