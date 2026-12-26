import Image from "next/image";
import { splitSections, type CaseStudy as Study } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import { labelLine, studyLabel } from "@/lib/work";
import { CaseSection } from "./CaseSection";
import { CaseShots } from "./CaseShots";
import { Flow } from "./Flow";
import { Markdown } from "./Markdown";
import { MetaRow } from "./MetaRow";
import { PageBand } from "./PageBand";
import { PageEnd } from "./PageEnd";

/**
 * A case study from content/case-studies/, in the order set by section 10 of the design spec:
 * label line, title, summary, meta row, the video or the cover image, the written sections
 * (the flow line sits under "How it works", the screenshots under "Proof"), then the links to
 * the next case study and to Contact. A case study with no "Proof" shows its screenshots at the top.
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
  // The headings that are added here follow the language of the case study.
  const own = getText(study.lang).ui;
  // A case study without an Amharic text is marked as English on the Amharic pages.
  const textLang = study.lang === lang ? undefined : study.lang;
  const { intro, sections } = splitSections(study.body);

  // "How it works" always shows the flow line. When the file has no such heading,
  // the section is added after "What I built".
  const ordered = [...sections];
  if (study.flow.length > 0 && !sections.some((s) => s.heading === own.howItWorks)) {
    const after = ordered.findIndex((s) => /^what i built/i.test(s.heading));
    ordered.splice(after === -1 ? Math.min(ordered.length, 2) : after + 1, 0, { heading: own.howItWorks, text: "" });
  }
  if (study.stack.length > 0 && !sections.some((s) => s.heading === own.stack)) {
    ordered.push({ heading: own.stack, text: study.stack.join(", ") });
  }

  const hasProof = sections.some((s) => /^proof$/i.test(s.heading));
  const topImage = hasProof && !study.clip ? study.cover : null;
  const stills = study.shots.filter((s) => s !== topImage);

  return (
    <article>
      <PageBand>
        <p className="meta">{labelLine(studyLabel(study, lang))}</p>
        <h1 className="page-title mt-2">{study.title}</h1>
        <p lang={textLang} className="lead measure mt-4">
          {study.summary}
        </p>
        <MetaRow
          lang={textLang}
          items={[
            [ui.role, study.role],
            [ui.year, study.period || study.year],
            [ui.stack, study.stack.join(", ")],
            [ui.status, study.status],
          ]}
        />
        {study.demo !== null && (
          <p className="mt-8">
            {study.demo ? (
              <a href={study.demo} rel="noopener noreferrer" className="button button-secondary">
                {ui.openDemo}
              </a>
            ) : (
              <a href="#contact" className="button button-secondary">
                {ui.demoOnRequest}
              </a>
            )}
          </p>
        )}
      </PageBand>

      <div className="page" lang={textLang}>
        {study.clip ? (
          /* The captions are already part of the picture, so the captions track is there to turn on, not on by itself. */
          <video
            controls
            preload="none"
            playsInline
            poster={study.clip.poster}
            width={1920}
            height={1080}
            aria-label={`${study.title}: ${own.demoVideo}`}
            className="shot mt-12 aspect-[16/9] h-auto w-full object-cover"
          >
            <source src={study.clip.src} type="video/mp4" />
            {study.clip.captions && <track kind="captions" src={study.clip.captions} srcLang="en" label="English" />}
          </video>
        ) : (
          topImage && (
            <Image
              src={topImage.src}
              alt={topImage.alt}
              width={topImage.width}
              height={topImage.height}
              sizes="(min-width: 73rem) 1120px, 100vw"
              priority
              className="shot mt-12 aspect-[16/10] h-auto w-full object-cover object-top"
            />
          )
        )}
        {!hasProof && (
          <CaseShots shots={stills} format={study.format} label={ui.screenshots} priority={!study.clip} className="mt-12" />
        )}

        <Markdown className="mt-12">{intro}</Markdown>

        {ordered.map((s) => (
          <CaseSection key={s.heading} heading={s.heading}>
            {s.heading === own.howItWorks && <Flow steps={study.flow} label={own.howItWorks} large className="mt-6" />}
            <Markdown className="mt-4">{s.text}</Markdown>
            {/^proof$/i.test(s.heading) && (
              <CaseShots shots={stills} format={study.format} label={own.screenshots} className="mt-8" />
            )}
          </CaseSection>
        ))}
      </div>
      <div className="page">
        <PageEnd next={next} lang={lang} />
      </div>
    </article>
  );
}
