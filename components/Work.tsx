import Image from "next/image";
import Link from "next/link";
import { featuredSlug, getProject, homeGridSlugs, type Project } from "@/lib/projects";
import { Icon } from "./Icon";

export function SectionHeader({
  eyebrow,
  title,
  aside,
}: {
  eyebrow: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="flex flex-col gap-3">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="reveal text-4xl font-bold tracking-[-0.03em] sm:text-[44px]">{title}</h2>
      </div>
      {aside && <p className="max-w-[420px] text-base leading-relaxed text-muted">{aside}</p>}
    </div>
  );
}

function Tag({ children, tint }: { children: React.ReactNode; tint?: string }) {
  return (
    <span
      className="tag"
      style={
        tint
          ? { background: `rgba(${tint},0.14)`, color: `rgb(${tint})` }
          : { background: "rgba(255,255,255,0.06)", color: "#d4d4d8" }
      }
    >
      {children}
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const isPhone = project.format === "phone";
  return (
    <article className="lift reveal group flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.025]">
      <Link
        href={`/work/${project.slug}`}
        aria-label={`${project.title} case study`}
        className="relative flex h-[320px] items-end justify-center overflow-hidden px-6 pt-8"
        style={{ background: `linear-gradient(180deg, rgba(${project.tint},0.15), rgba(10,10,12,0))` }}
      >
        {isPhone ? (
          <Image
            src={project.cover}
            alt={`${project.title} screenshot`}
            width={170}
            height={288}
            sizes="170px"
            className="shot h-[288px] w-[170px] rounded-t-[22px] border border-b-0 border-white/[0.14] object-cover object-top"
          />
        ) : (
          <Image
            src={project.cover}
            alt={`${project.title} screenshot`}
            width={520}
            height={288}
            sizes="(max-width: 768px) 90vw, 520px"
            className="shot h-[260px] w-full max-w-[520px] rounded-t-[14px] border border-b-0 border-white/[0.14] object-cover object-top"
          />
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-7">
        <div className="flex flex-wrap gap-1.5">
          <Tag tint={project.tint}>{project.badge.toUpperCase()}</Tag>
          <Tag>CLIENT · {project.location.split(", ").pop()?.toUpperCase()}</Tag>
        </div>
        <h3 className="text-2xl font-bold tracking-[-0.02em]">{project.title}</h3>
        <p className="text-[15px] leading-relaxed text-muted">{project.summary}</p>
        <p className="text-sm text-soft">
          <span className="text-muted">Role ·</span> {project.role} · {project.period}
        </p>
        <div className="mt-auto pt-1.5">
          <Link href={`/work/${project.slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold">
            Case study <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const featured = getProject(featuredSlug)!;
  const grid = homeGridSlugs.map((s) => getProject(s)!);

  return (
    <section id="work" className="border-t border-white/[0.06] px-5 py-24 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <SectionHeader
          eyebrow="01 · Selected work"
          title="Real products, real clients."
          aside="Each project says what I did, how it shipped and what it involved."
        />

        <article className="lift reveal flex flex-wrap items-center gap-10 rounded-3xl border border-white/10 bg-[linear-gradient(160deg,rgba(245,158,11,0.08),rgba(255,255,255,0.02)_55%)] p-7 sm:p-10">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Tag tint={featured.tint}>{featured.badge.toUpperCase()}</Tag>
              <Tag>CLIENT · USA</Tag>
            </div>
            <h3 className="text-3xl font-bold tracking-[-0.025em] sm:text-4xl">{featured.title}</h3>
            <p className="text-[17px] leading-relaxed text-muted">{featured.summary}</p>
            <ul className="flex flex-col gap-2.5">
              {["Real-time chat and location-based discovery", "In-app purchases", "Built in Flutter with Firebase"].map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] text-soft">
                  <span className="text-accent-2">—</span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="text-sm text-soft">
              <span className="text-muted">Role ·</span> {featured.role} · {featured.period}
            </p>
            <Link href={`/work/${featured.slug}`} className="inline-flex min-h-11 items-center gap-1.5 self-start font-semibold">
              Read the case study <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className="flex min-w-0 flex-[1_1_400px] items-end justify-center gap-5">
            <Image
              src={featured.screenshots[0]}
              alt={`${featured.title} swipe screen`}
              width={190}
              height={400}
              sizes="190px"
              className="shot h-[400px] w-[190px] rounded-[26px] border border-white/[0.14] object-cover object-top shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] max-sm:h-[320px] max-sm:w-[150px]"
            />
            <Image
              src={featured.screenshots[1]}
              alt={`${featured.title} events screen`}
              width={190}
              height={400}
              sizes="190px"
              className="shot mb-10 h-[400px] w-[190px] rounded-[26px] border border-white/[0.14] object-cover object-top shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] max-sm:h-[320px] max-sm:w-[150px]"
            />
          </div>
        </article>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {grid.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <Link href="/work" className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] text-soft hover:text-fg">
          All projects, including Sefere Web and Sefere Theme Studio <Icon name="arrow" size={16} />
        </Link>
      </div>
    </section>
  );
}
