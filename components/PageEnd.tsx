import Link from "next/link";

/** The last block of a case study: a link to the next one and a link to Contact. */
export function PageEnd({ next }: { next?: { href: string; title: string; label: string } }) {
  return (
    <nav aria-label="More" className="mt-18 border-t border-line pt-6 md:mt-28">
      <ul className="flex flex-wrap gap-x-8 gap-y-1">
        {next && (
          <li>
            <Link href={next.href} className="inline-block py-2">
              {next.label}: {next.title}
            </Link>
          </li>
        )}
        <li>
          <Link href="/#contact" className="inline-block py-2">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
