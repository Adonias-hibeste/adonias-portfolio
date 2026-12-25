import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { ClientProject } from "@/components/ClientProject";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCaseStudies } from "@/lib/content";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Params = Promise<{ slug: string }>;

// Only the pages listed below exist. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = new Set([...getCaseStudies().map((s) => s.slug), ...projects.map((p) => p.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudies().find((s) => s.slug === slug);
  const project = projects.find((p) => p.slug === slug);
  const title = study?.title ?? project?.title;
  if (!title) return {};
  const description = study ? study.result || undefined : project?.summary;
  const image = study ? study.image?.src : project?.cover;
  return {
    title: `${title} — case study`,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: `${title} — ${site.name}`,
      description,
      url: `/work/${slug}`,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function WorkPage({ params }: { params: Params }) {
  const { slug } = await params;

  // A product case study in content/case-studies/ takes the address first.
  const studies = getCaseStudies();
  const studyIndex = studies.findIndex((s) => s.slug === slug);
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  if (studyIndex === -1 && projectIndex === -1) notFound();

  return (
    <>
      <Header />
      <main id="main" className="page">
        {studyIndex !== -1 ? (
          <CaseStudy
            study={studies[studyIndex]}
            next={studies.length > 1 ? studies[(studyIndex + 1) % studies.length] : undefined}
          />
        ) : (
          <ClientProject project={projects[projectIndex]} next={projects[(projectIndex + 1) % projects.length]} />
        )}
      </main>
      <Footer />
    </>
  );
}
