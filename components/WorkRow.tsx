import Link from "next/link";
import { fill, type Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import { labelLine, type WorkItem } from "@/lib/work";
import { WorkImage } from "./WorkImage";

/**
 * One project in the list on /work: a large image well on the left, then the label line,
 * the name, two or three sentences, what it was built with, and the link to the case study.
 * A confidential project shows a blurred image, its type and year, and nothing else.
 */
export function WorkRow({ item, priority = false, lang = "en" }: { item: WorkItem; priority?: boolean; lang?: Lang }) {
  const { ui } = getText(lang);
  // Every row uses the same two columns, so the text lines up down the list even when a project has no image yet.
  const grid = "grid items-center gap-6 md:grid-cols-2 md:gap-8 lg:gap-12";
  const sizes = "(min-width: 73rem) 470px, (min-width: 48rem) 42vw, 90vw";

  if (item.confidential) {
    return (
      <article className={grid}>
        <WorkImage item={item} sizes={sizes} large lang={lang} />
        <div className="md:col-start-2">
          <h2 className="row-title">{ui.confidential}</h2>
          <p className="meta mt-2">{[item.type, item.year].filter(Boolean).join(" · ")}</p>
        </div>
      </article>
    );
  }

  return (
    <article className={grid}>
      <WorkImage item={item} sizes={sizes} priority={priority} large />
      <div className="md:col-start-2">
        <p className="meta">{labelLine(item)}</p>
        <h2 className="row-title mt-2">{item.title}</h2>
        {item.summary && (
          <p lang={item.lang} className="secondary measure mt-3">
            {item.summary}
          </p>
        )}
        {item.stack.length > 0 && (
          <>
            <p className="label mt-6">{ui.builtWith}</p>
            <ul className="mt-2 list-disc gap-x-8 pl-5 sm:columns-2">
              {item.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}
        {item.href && (
          <p className="mt-6">
            <Link href={item.href} className="button button-secondary">
              {fill(ui.caseStudy, { title: item.title })}
            </Link>
          </p>
        )}
      </div>
    </article>
  );
}
