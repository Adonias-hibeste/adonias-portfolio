import Link from "next/link";

/** The last block of a case study: a link to the next one. The Contact band follows it on every page. */
export function PageEnd({ next }: { next?: { href: string; title: string } }) {
  if (!next) return null;
  return (
    <nav aria-label="More" className="mt-18 md:mt-28">
      <p className="label">Next case study</p>
      <p className="mt-1">
        <Link href={next.href} className="row-title inline-block py-1">
          {next.title}
        </Link>
      </p>
    </nav>
  );
}
