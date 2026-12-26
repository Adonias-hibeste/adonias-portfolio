import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";

/** The last block of a case study: a link to the next one. The Contact band follows it on every page. */
export function PageEnd({ next, lang = "en" }: { next?: { href: string; title: string }; lang?: Lang }) {
  if (!next) return null;
  const { ui } = getText(lang);
  return (
    <nav aria-label={ui.more} className="mt-18 md:mt-28">
      <p className="label">{ui.nextCaseStudy}</p>
      <p className="mt-1">
        <Link href={next.href} className="row-title inline-block py-1">
          {next.title}
        </Link>
      </p>
    </nav>
  );
}
