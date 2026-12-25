import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

/** Name on the left, text links on the right. Not sticky. It wraps on small screens instead of collapsing. */
export function Header() {
  return (
    <header className="page flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 pt-6 md:pt-8">
      <Link href="/" className="project-name py-2">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-block py-2">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={site.cv} className="inline-block py-2">
              CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
