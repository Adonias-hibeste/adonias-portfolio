import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { AskSite } from "@/components/AskSite";
import { CaseStudy } from "@/components/CaseStudy";
import { ClientProject } from "@/components/ClientProject";
import { ClientWork } from "@/components/ClientWork";
import { Contact } from "@/components/Contact";
import { FactsStrip } from "@/components/FactsStrip";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HowICanHelp } from "@/components/HowICanHelp";
import { Opening } from "@/components/Opening";
import { Proof } from "@/components/Proof";
import { SelectedWork } from "@/components/SelectedWork";
import { WorkFilter } from "@/components/WorkFilter";
import { WorkRow } from "@/components/WorkRow";
import { getCaseStudies } from "@/lib/content";
import { fill, localHref, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/metadata";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { getText } from "@/lib/text";
import { getCategories, getSelectedWork, getWork } from "@/lib/work";

/*
  Every page of the site, written once and used by both languages.
  The files under app/ only say which language a page is in.
*/

/** The home page, in the order set by section 8 of the design spec. */
export function HomePage({ lang }: { lang: Lang }) {
  // The header's Work link lands on the first work section that is present.
  const hasSelectedWork = getSelectedWork(lang) !== null;

  return (
    <>
      <Header lang={lang} />
      <main id="main">
        <Opening lang={lang} />
        <FactsStrip lang={lang} />
        <AskSite lang={lang} />
        <SelectedWork id="work" lang={lang} />
        <ClientWork id={hasSelectedWork ? "client-work" : "work"} allWorkLink={!hasSelectedWork} lang={lang} />
        <HowICanHelp lang={lang} />
        <Proof lang={lang} />
        <Faq lang={lang} />
        <About lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer flush lang={lang} />
    </>
  );
}

export function homeMetadata(lang: Lang): Metadata {
  return { alternates: alternates(lang, "/") };
}

/** All work: every project, newest first, in one repeated format, with filter chips above the list. */
export function AllWorkPage({ lang }: { lang: Lang }) {
  const { ui } = getText(lang);
  const work = getWork(lang);
  // A filter with no project behind it is left out.
  const filters = [
    { key: "all", label: ui.all },
    ...getCategories(lang).filter((c) => work.some((w) => w.category === c.key)),
  ];

  return (
    <>
      <Header lang={lang} />
      <main id="main">
        <WorkFilter
          title={ui.allWork}
          labels={{ filter: ui.filterProjects, showing: ui.showing }}
          filters={filters}
          items={work.map((item, i) => ({
            key: item.slug,
            category: item.category,
            node: <WorkRow item={item} priority={i === 0} lang={lang} />,
          }))}
        />
        <Contact lang={lang} />
      </main>
      <Footer flush lang={lang} />
    </>
  );
}

export function allWorkMetadata(lang: Lang): Metadata {
  const { ui } = getText(lang);
  return {
    title: ui.allWork,
    description: ui.allWorkDescription,
    alternates: alternates(lang, "/work"),
    openGraph: { url: localHref(lang, "/work") },
  };
}

/** Every project with a page, newest first. A confidential project has no page. */
function projectPages(lang: Lang) {
  return getWork(lang).filter((w) => w.href !== null);
}

export function projectParams() {
  return projectPages("en").map((w) => ({ slug: w.slug }));
}

export function projectMetadata(lang: Lang, slug: string): Metadata {
  const item = projectPages(lang).find((w) => w.slug === slug);
  if (!item) return {};
  const description = item.summary || item.result || undefined;
  const image = item.images[0]?.src;
  return {
    title: fill(getText(lang).ui.caseStudyTitle, { title: item.title }),
    description,
    alternates: alternates(lang, `/work/${slug}`),
    openGraph: {
      title: `${item.title} — ${site.name}`,
      description,
      url: localHref(lang, `/work/${slug}`),
      ...(image ? { images: [image] } : {}),
    },
  };
}

/** One project: a case study from content/case-studies/, or a client project. */
export function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const all = projectPages(lang);
  const index = all.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();

  const nextItem = all.length > 1 ? all[(index + 1) % all.length] : undefined;
  const next = nextItem ? { href: nextItem.href!, title: nextItem.title } : undefined;

  // A case study in content/case-studies/ takes the address before a client project with the same slug.
  const study = getCaseStudies().find((s) => s.slug === slug && !s.confidential);
  const project = getProject(slug, lang);

  return (
    <>
      <Header lang={lang} />
      <main id="main">
        {study ? (
          <CaseStudy study={study} next={next} lang={lang} />
        ) : project ? (
          <ClientProject project={project} next={next} lang={lang} />
        ) : (
          notFound()
        )}
        <Contact lang={lang} />
      </main>
      <Footer flush lang={lang} />
    </>
  );
}

/** The page for an address that does not exist. */
export function NotFoundPage({ lang }: { lang: Lang }) {
  const { ui } = getText(lang);
  return (
    <>
      <Header lang={lang} />
      <main id="main">
        <div className="page pt-12 md:pt-18">
          <h1 className="page-title">{ui.notFoundTitle}</h1>
          <p className="lead measure mt-4">{ui.notFoundLead}</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
            <li>
              <Link href={localHref(lang, "/")} className="inline-block py-2">
                {ui.backHome}
              </Link>
            </li>
            <li>
              <Link href={localHref(lang, "/work")} className="inline-block py-2">
                {ui.allWork}
              </Link>
            </li>
          </ul>
        </div>
        <Contact lang={lang} />
      </main>
      <Footer flush lang={lang} />
    </>
  );
}
