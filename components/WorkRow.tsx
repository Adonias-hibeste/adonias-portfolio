import Link from "next/link";
import { labelLine, type WorkItem } from "@/lib/work";
import { WorkImage } from "./WorkImage";

/**
 * One project in the list on /work: the screenshot on the left, then the label line,
 * name, two or three sentences, stack and link.
 * A confidential project shows a blurred image, its type and year, and nothing else.
 */
export function WorkRow({ item, priority = false }: { item: WorkItem; priority?: boolean }) {
  // Every row uses the same two columns, so the text lines up down the list even when a project has no image yet.
  const grid = "grid items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8";
  const sizes = "(min-width: 73rem) 430px, (min-width: 48rem) 40vw, 100vw";

  if (item.confidential) {
    return (
      <article className={grid}>
        <WorkImage item={item} sizes={sizes} />
        <div className="md:col-start-2">
          <h2 className="card-title">Confidential project</h2>
          <p className="meta mt-2">{[item.type, item.year].filter(Boolean).join(" · ")}</p>
        </div>
      </article>
    );
  }

  return (
    <article className={grid}>
      <WorkImage item={item} sizes={sizes} priority={priority} />
      <div className="md:col-start-2">
        <p className="meta">{labelLine(item)}</p>
        <h2 className="card-title mt-2">{item.title}</h2>
        {item.summary && <p className="secondary measure mt-2">{item.summary}</p>}
        {item.stack.length > 0 && <p className="meta mt-4">{item.stack.join(", ")}</p>}
        {item.href && (
          <p className="mt-2">
            <Link href={item.href} className="inline-block py-2">
              {item.title} case study
            </Link>
          </p>
        )}
      </div>
    </article>
  );
}
