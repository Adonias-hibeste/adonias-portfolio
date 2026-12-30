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
import { StatusColumns } from "./StatusColumns";
import { SystemDiagram } from "./SystemDiagram";

/**
 * A case study from content/case-studies/, in the order set by section 10 of the design spec:
 * label line, title, summary, demo link, the video or the cover image, the meta row, the written sections
 * (the flow line and the diagram sit under "How it works", the stack before "Status", the screenshots under
 * "Proof", which is last), then the links to the next case study and to Contact.
 * A case study with no "Proof" keeps the meta row at the top and shows its screenshots under it.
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
    const status = ordered.findIndex((s) => /^status$/i.test(s.heading));
    ordered.splice(status === -1 ? ordered.length : status, 0, { heading: own.stack, text: study.stack.join(", ") });
  }

  const hasProof = sections.some((s) => /^proof$/i.test(s.heading));
  const topImage = hasProof && !study.clip ? study.cover : null;
  // Text above the first heading, such as the date of the numbers in the film, stands under the video.
  // The cover is the picture of the cards. With a video or as the top image it is not shown a second time.
  const stills = study.shots.filter((s) => s !== topImage && !(study.clip && s === study.cover));
  const meta = (
    <MetaRow
      lang={textLang}
      items={[
        [ui.role, study.role],
        [ui.year, study.period || study.year],
        [ui.status, study.status],
      ]}
    />
  );

  return (
    <article>
      <PageBand>
        <p className="meta">{labelLine(studyLabel(study, lang))}</p>
        <h1 className="page-title mt-2">{study.title}</h1>
        <p lang={textLang} className="lead measure mt-4">
          {study.summary}
        </p>
        {!hasProof && meta}
        {(study.links.length > 0 || study.own) && (
          <p className="mt-8 flex flex-wrap gap-4">
            {study.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                rel="noopener noreferrer"
                lang={/^live demo$/i.test(link.label) ? undefined : textLang}
                className="button button-secondary"
              >
                {/^live demo$/i.test(link.label) ? ui.openDemo : link.label}
              </a>
            ))}
            {study.links.length === 0 && (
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
        {hasProof && meta}
        {!hasProof && (
          <CaseShots shots={stills} format={study.format} label={ui.screenshots} priority={!study.clip} className="mt-12" />
        )}

        <Markdown className="mt-12">{intro}</Markdown>

        {ordered.map((s) => (
          <CaseSection key={s.heading} heading={s.heading}>
            {s.heading === own.howItWorks && <Flow steps={study.flow} label={own.howItWorks} large className="mt-6" />}
            {s.heading === own.howItWorks && (
              <SystemDiagram layers={study.system} label={own.systemDiagram} className="mt-8" />
            )}
            {/^status$/i.test(s.heading) ? (
              <StatusColumns>{s.text}</StatusColumns>
            ) : (
              <Markdown className="mt-4">{s.text}</Markdown>
            )}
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
