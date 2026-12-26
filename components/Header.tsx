import { localHref, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getText } from "@/lib/text";
import { HeaderBar } from "./HeaderBar";

/** The header of a page in one language. The bar itself runs in the browser, so it gets only the words it shows. */
export function Header({ lang = "en" }: { lang?: Lang }) {
  const t = getText(lang);
  const { getInTouch, menu, close, mainNav, darkTheme } = t.ui;
  return (
    <HeaderBar
      name={site.name}
      home={localHref(lang, "/")}
      nav={t.nav.map((l) => ({ ...l, href: localHref(lang, l.href) }))}
      labels={{ getInTouch, menu, close, mainNav, darkTheme }}
    />
  );
}
