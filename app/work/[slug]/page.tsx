import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — case study`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} — ${site.name}`, description: p.summary, images: [p.cover] },
  };
}

export default async function CaseStudy({ params }: { params: Params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const isPhone = p.format === "phone";

  return (
    <>
      <Nav />
      <main id="main">
        <section className="glow px-5 pb-16 pt-12 sm:px-8">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-8">
            <Link href="/work" className="inline-flex min-h-11 items-center gap-2 self-start text-sm text-soft hover:text-fg">
              <Icon name="back" size={16} /> All work
            </Link>
            <div className="flex flex-wrap gap-2">
              <span className="tag" style={{ background: `rgba(${p.tint},0.14)`, color: `rgb(${p.tint})` }}>
                {p.badge.toUpperCase()}
              </span>
              <span className="tag bg-white/[0.06] text-soft">CLIENT · {p.location.toUpperCase()}</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-[-0.035em] sm:text-6xl">{p.title}</h1>
            <p className="max-w-[760px] text-lg leading-relaxed text-muted sm:text-xl">{p.summary}</p>

            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
              {[
                ["Client", p.client],
                ["My role", p.role],
                ["When", p.period],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 bg-ink px-5 py-4">
                  <dt className="text-xs text-muted">{k}</dt>
                  <dd className="text-[15px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-label="Screenshots" className="border-y border-white/[0.06] bg-white/[0.015] py-12">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <div className={`flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 ${isPhone ? "" : "flex-col sm:flex-row"}`}>
              {p.screenshots.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt={`${p.title} screenshot ${i + 1}`}
                  width={isPhone ? 220 : 720}
                  height={isPhone ? 470 : 450}
                  sizes={isPhone ? "220px" : "(max-width: 768px) 90vw, 720px"}
                  priority={i < 2}
                  className={`shrink-0 snap-start rounded-[22px] border border-white/[0.12] object-cover object-top ${isPhone ? "h-[470px] w-[220px]" : "h-auto w-full sm:h-[420px] sm:w-[680px]"}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-12 md:grid-cols-[minmax(0,1fr)_320px]">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-3">
                <h2 className="eyebrow">The problem</h2>
                <p className="text-lg leading-relaxed text-soft">{p.problem}</p>
              </div>
              <div className="flex flex-col gap-4">
                <h2 className="eyebrow">What I built</h2>
                <ul className="flex flex-col gap-3">
                  {p.built.map((b) => (
                    <li key={b} className="flex gap-3 text-[17px] leading-relaxed text-soft">
                      <Icon name="check" size={20} className="mt-1 shrink-0 text-accent-2" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <aside className="flex h-fit flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <h2 className="eyebrow">Stack</h2>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="tag border border-white/[0.12] text-soft">
                    {s}
                  </span>
                ))}
              </div>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Project like ${p.title}`)}`}
                className="btn btn-primary mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold"
              >
                Build something like this
              </a>
            </aside>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-5 py-12 sm:px-8">
          <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4">
            <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-soft hover:text-fg">
              <Icon name="back" size={16} /> All work
            </Link>
            <Link href={`/work/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold">
              Next: {next.title} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
