import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WorkFilter } from "@/components/WorkFilter";
import { WorkRow } from "@/components/WorkRow";
import { categories, getWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "All work",
  description: "Every project on this site, newest first: own products and client work.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work" },
};

/** All work: every project, newest first, in one repeated format, with filter chips above the list. */
export default function AllWork() {
  const work = getWork();
  // A filter with no project behind it is left out.
  const filters = [
    { key: "all", label: "All" },
    ...categories.filter((c) => work.some((w) => w.category === c.key)),
  ];

  return (
    <>
      <Header />
      <main id="main" className="page pt-12 md:pt-18">
        <h1 className="page-title">All work</h1>
        <div className="mt-8">
          <WorkFilter
            filters={filters}
            items={work.map((item, i) => ({
              key: item.slug,
              category: item.category,
              node: <WorkRow item={item} priority={i === 0} />,
            }))}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
