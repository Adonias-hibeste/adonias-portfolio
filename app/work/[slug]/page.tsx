import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { ClientProject } from "@/components/ClientProject";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCaseStudies } from "@/lib/content";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { getWork } from "@/lib/work";

type Params = Promise<{ slug: string }>;

// Only the pages listed below exist. Any other address is a 404.
export const dynamicParams = false;

/** Every project with a page, newest first. A confidential project has no page. */
function pages() {
  return getWork().filter((w) => w.href !== null);
}

export function generateStaticParams() {
  return pages().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const item = pages().find((w) => w.slug === slug);
  if (!item) return {};
  const description = item.summary || item.result || undefined;
  const image = item.images[0]?.src;
  return {
    title: `${item.title} — case study`,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: `${item.title} — ${site.name}`,
      description,
      url: `/work/${slug}`,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function WorkPage({ params }: { params: Params }) {
  const { slug } = await params;
  const all = pages();
  const index = all.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();

  const nextItem = all.length > 1 ? all[(index + 1) % all.length] : undefined;
  const next = nextItem ? { href: nextItem.href!, title: nextItem.title } : undefined;

  // A case study in content/case-studies/ takes the address before a client project with the same slug.
  const study = getCaseStudies().find((s) => s.slug === slug && !s.confidential);
  const project = getProject(slug);

  return (
    <>
      <Header />
      <main id="main">
        {study ? <CaseStudy study={study} next={next} /> : project ? <ClientProject project={project} next={next} /> : notFound()}
        <Contact />
      </main>
      <Footer flush />
    </>
  );
}
