import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { ProjectCard } from "@/components/Work";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Client projects by Adonias Hibeste: mobile apps, web portals and tools for teams in the US, Canada and Romania.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main id="main" className="glow px-5 pb-24 pt-16 sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 self-start text-sm text-soft hover:text-fg">
            <Icon name="back" size={16} /> Home
          </Link>
          <div className="flex flex-col gap-4">
            <span className="eyebrow">All work</span>
            <h1 className="text-4xl font-extrabold tracking-[-0.035em] sm:text-6xl">Every project, with my role in it.</h1>
            <p className="max-w-[640px] text-lg leading-relaxed text-muted">
              Client work since August 2025. Each case study covers the problem, what I built and the stack. New AI projects
              will be added here as they ship.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
