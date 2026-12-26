import { lastUpdated } from "@/lib/build";
import type { Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";

/**
 * Year, city, and the date the site was last updated.
 * With `flush`, the footer follows a closing band directly, so it has no gap or line above it.
 */
export function Footer({ flush = false, lang = "en" }: { flush?: boolean; lang?: Lang }) {
  const t = getText(lang);
  return (
    <footer className={flush ? "page py-6" : "page section pb-12"}>
      <ul className={`meta flex flex-wrap gap-x-6 gap-y-1${flush ? "" : " border-t border-line pt-6"}`}>
        <li>© {lastUpdated.year}</li>
        <li>{t.city}</li>
        <li>
          {t.ui.lastUpdated} <time dateTime={lastUpdated.iso}>{lastUpdated.text[lang]}</time>
        </li>
      </ul>
    </footer>
  );
}
