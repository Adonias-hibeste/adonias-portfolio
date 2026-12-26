import { lastUpdated } from "@/lib/build";
import { site } from "@/lib/site";

/**
 * Year, city, and the date the site was last updated.
 * With `flush`, the footer follows a closing band directly, so it has no gap or line above it.
 */
export function Footer({ flush = false }: { flush?: boolean }) {
  return (
    <footer className={flush ? "page py-6" : "page section pb-12"}>
      <ul className={`meta flex flex-wrap gap-x-6 gap-y-1${flush ? "" : " border-t border-line pt-6"}`}>
        <li>© {lastUpdated.year}</li>
        <li>{site.city}</li>
        <li>
          Last updated <time dateTime={lastUpdated.iso}>{lastUpdated.text}</time>
        </li>
      </ul>
    </footer>
  );
}
