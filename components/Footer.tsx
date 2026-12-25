import { lastUpdated } from "@/lib/build";
import { site } from "@/lib/site";

/** Year, city, and the date the site was last updated. */
export function Footer() {
  return (
    <footer className="page section pb-12">
      <ul className="meta flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-6">
        <li>© {lastUpdated.year}</li>
        <li>{site.city}</li>
        <li>
          Last updated <time dateTime={lastUpdated.iso}>{lastUpdated.text}</time>
        </li>
      </ul>
    </footer>
  );
}
