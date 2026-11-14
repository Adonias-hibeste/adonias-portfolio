import Image from "next/image";
import { site, stats } from "@/lib/site";
import { Icon } from "./Icon";

const line1 = ["I", "build", "AI", "agents"];
const line2 = ["and", "the", "apps", "around", "them."];

export function Hero() {
  let i = 0;
  const word = (w: string) => (
    <span key={`${w}-${i}`} className="word" style={{ animationDelay: `${(i++ * 0.08).toFixed(2)}s` }}>
      {w}
    </span>
  );
  const join = (words: string[]) => words.flatMap((w, idx) => (idx === 0 ? [word(w)] : [" ", word(w)]));

  return (
    <section id="top" className="glow px-5 pb-24 pt-16 sm:px-8 sm:pt-[88px]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-16">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-7">
          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-accent/25 bg-accent/[0.08] px-3.5 py-2 font-mono text-xs tracking-[0.04em] text-accent-3">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            FULL-STACK AI DEVELOPER · OPEN TO NEW PROJECTS
          </div>

          <h1 className="text-[44px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[56px] lg:text-[68px]">
            {join(line1)}
            <br />
            <span className="text-accent-2">{join(line2)}</span>
          </h1>

          <p className="fade-in max-w-[560px] text-lg leading-relaxed text-muted sm:text-[19px]" style={{ animationDelay: ".75s" }}>
            AI agents, RAG and AI-powered web and mobile apps, built end to end. Since August 2025 I&apos;ve shipped
            products for clients in the US, Canada and Romania, including an app released on the iOS App Store.
          </p>

          <div className="fade-in flex flex-wrap gap-3" style={{ animationDelay: ".9s" }}>
            <a href="#work" className="btn btn-primary inline-flex min-h-[52px] items-center gap-2.5 rounded-xl px-6 text-base font-semibold">
              See my work <Icon name="arrow" />
            </a>
            <a href="#ask" className="btn btn-ghost inline-flex min-h-[52px] items-center gap-2.5 rounded-xl px-6 text-base font-semibold">
              <Icon name="spark" className="text-accent-2" /> Ask me anything
            </a>
            <a
              href={site.cv}
              download
              className="inline-flex min-h-[52px] items-center gap-2 px-2 text-[15px] font-medium text-soft hover:text-fg"
            >
              <Icon name="download" size={17} /> CV (PDF)
            </a>
          </div>

          <dl className="fade-in mt-2 grid grid-cols-2 gap-y-6 border-t border-white/[0.08] pt-6 sm:grid-cols-4" style={{ animationDelay: "1.05s" }}>
            {stats.map((s, idx) => (
              <div
                key={s.label}
                className={`flex flex-col gap-1 px-4 first:pl-0 ${idx > 0 ? "sm:border-l sm:border-white/[0.08]" : ""} ${idx % 2 === 1 ? "border-l border-white/[0.08]" : "max-sm:pl-0"}`}
              >
                <dt className="order-2 text-[13px] text-muted">{s.label}</dt>
                <dd className="order-1 text-[28px] font-bold tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="portrait relative mx-auto min-w-[260px] flex-[0_1_360px]" style={{ transform: "rotate(2deg)" }}>
          <div className="relative aspect-[943/1200] overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#1a1c20] shadow-[0_40px_100px_-30px_rgba(245,158,11,0.35)]">
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(max-width: 768px) 80vw, 360px"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-ink/90" />
            <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[18px] !bg-ink/55 px-[18px] py-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-base font-bold">4 client products shipped</span>
                <span className="text-[13px] text-muted">For teams in the US, Canada and Romania</span>
              </div>
              <a
                href="#ask"
                aria-label="Ask me a question"
                className="btn btn-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              >
                <Icon name="chat" size={20} />
              </a>
            </div>
          </div>
          <a
            href="#ask"
            className="absolute -left-11 top-10 hidden min-h-11 -rotate-[4deg] items-center gap-2 rounded-full border border-accent/40 bg-[#121417]/80 px-4 text-sm font-semibold text-[#fef3c7] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.7)] backdrop-blur-md hover:text-fg sm:inline-flex"
          >
            <Icon name="spark" size={15} className="text-accent-2" /> Ask me anything →
          </a>
        </div>
      </div>
    </section>
  );
}
