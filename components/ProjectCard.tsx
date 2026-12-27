import Link from "next/link";
import { labelLine, type WorkItem } from "@/lib/work";
import { Flow } from "./Flow";
import { WorkImage } from "./WorkImage";

/** The parts of a card, in the order of the design spec: label line, name, summary, flow line, stack line. */
function CardText({ item }: { item: WorkItem }) {
  return (
    <div>
      <p className="meta">{labelLine(item)}</p>
      <h3 className="card-title mt-2">{item.title}</h3>
      <div lang={item.lang}>
        {item.summary && <p className="secondary mt-2">{item.summary}</p>}
        {/* Phones get the shorter card. Both lines are on the case study. */}
        <div className="hidden md:block">
          <Flow steps={item.flow} className="mt-4" />
        </div>
        {item.stack.length > 0 && <p className="meta mt-4 hidden md:block">{item.stack.join(", ")}</p>}
      </div>
    </div>
  );
}

/** A project card: the screenshots, then the text. The whole card links to the case study. */
export function ProjectCard({ item }: { item: WorkItem }) {
  if (!item.href) return null;
  return (
    <Link href={item.href} className="card grid h-full content-start gap-6">
      <WorkImage item={item} sizes="(min-width: 64rem) 310px, 90vw" />
      <CardText item={item} />
    </Link>
  );
}

/** The featured card: the same parts in two columns, with a real screenshot on the left. */
export function FeaturedCard({ item, priority = false }: { item: WorkItem; priority?: boolean }) {
  if (!item.href) return null;
  const hasImage = item.images.length > 0;
  return (
    <Link href={item.href} className={`card${hasImage ? " grid items-center gap-6 md:grid-cols-2 md:gap-8" : ""}`}>
      <WorkImage item={item} sizes="(min-width: 73rem) 520px, (min-width: 48rem) 45vw, 100vw" priority={priority} />
      <CardText item={item} />
    </Link>
  );
}
