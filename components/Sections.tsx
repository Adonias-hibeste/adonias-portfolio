import Image from "next/image";
import { experience, workProcess, reviews, site } from "@/lib/site";
import { Icon } from "./Icon";
import { SectionHeader } from "./Work";

const processIcon = { clipboard: "clipboard", play: "play", check: "check", book: "book" } as const;

export function Process() {
  return (
    <section id="process" className="border-t border-white/[0.06] bg-white/[0.015] px-5 py-24 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <SectionHeader eyebrow="02 · How I work" title="What working with me looks like." />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workProcess.map((p) => (
            <div key={p.title} className="lift reveal flex flex-col gap-3 rounded-[18px] border border-white/[0.08] bg-ink/60 p-7">
              <Icon name={processIcon[p.icon]} size={26} strokeWidth={1.8} className="text-accent-2" />
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="border-t border-white/[0.06] px-5 py-24 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <span className="eyebrow">03 · Experience</span>
          <h2 className="reveal text-4xl font-bold tracking-[-0.03em] sm:text-[44px]">Remote, for teams on three continents.</h2>
          <p className="text-base leading-relaxed text-muted">
            BSc in Electrical &amp; Computer Engineering, Arba Minch University, 2025. Freelancing since August 2025.
          </p>
          <a
            href={site.cv}
            download
            className="btn btn-ghost mt-2 inline-flex min-h-12 items-center gap-2.5 self-start rounded-xl px-5 font-semibold"
          >
            <Icon name="download" size={17} /> Download full CV (PDF)
          </a>
        </div>
        <ol className="flex min-w-0 flex-[2_1_560px] flex-col">
          {experience.map((e, i) => (
            <li
              key={e.company}
              className={`reveal grid grid-cols-1 gap-2 border-t border-white/[0.08] py-6 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6 ${i === experience.length - 1 ? "border-b" : ""}`}
            >
              <span className="font-mono text-[13px] text-muted">{e.period}</span>
              <div className="flex flex-col gap-1">
                <span className="text-lg font-semibold">
                  {e.title} · {e.company}
                </span>
                <span className="text-sm text-muted">{e.meta}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="border-t border-white/[0.06] bg-white/[0.015] px-5 py-24 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <SectionHeader
          eyebrow="04 · Reviews"
          title="In my clients' own words."
          aside="Unedited screenshots of five-star Upwork reviews."
        />
        <div className="columns-1 gap-5 md:columns-2 [&>*]:mb-5">
          {reviews.map((r) => (
            <figure key={r.image} className="reveal break-inside-avoid overflow-hidden rounded-[18px] border border-white/[0.08] bg-ink-2">
              <figcaption className="flex flex-wrap justify-between gap-3 border-b border-white/[0.06] px-5 py-3.5 text-[13px]">
                <span className="font-semibold">Verified Upwork review · {r.project}</span>
                <span className="font-mono text-muted">{r.date}</span>
              </figcaption>
              <Image
                src={r.image}
                alt={`Upwork review for ${r.project.toLowerCase()}`}
                width={r.width}
                height={r.height}
                sizes="(max-width: 768px) 95vw, 590px"
                className="block h-auto w-full"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="border-t border-white/[0.06] px-5 py-28 sm:px-8">
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 text-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/[0.08] px-4 py-2 font-mono text-xs tracking-[0.04em] text-accent-3">
          <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
          AVAILABLE NOW · ADDIS ABABA · UTC+3
        </div>
        <h2 className="reveal text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[52px]">
          Have an AI feature or app in mind?
        </h2>
        <p className="max-w-[600px] text-lg leading-relaxed text-muted">
          Tell me what you want to build. I&apos;ll reply with how I&apos;d approach it and what I&apos;d need from you.
        </p>
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`}
          className="btn btn-primary inline-flex min-h-14 max-w-full items-center gap-2.5 rounded-[14px] px-7 text-base font-bold break-all sm:text-[17px]"
        >
          <Icon name="mail" size={19} /> {site.email}
        </a>
        <div className="flex flex-wrap justify-center gap-6 text-[15px]">
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-soft hover:text-fg">
            LinkedIn <Icon name="external" size={15} />
          </a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-soft hover:text-fg">
            GitHub <Icon name="external" size={15} />
          </a>
          <a href={site.cv} download className="inline-flex min-h-11 items-center gap-1 text-soft hover:text-fg">
            CV (PDF) <Icon name="download" size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 text-[13px] text-muted">
        <span>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </span>
        <span className="font-mono">Built with Next.js · Assistant grounded in my CV</span>
      </div>
    </footer>
  );
}
