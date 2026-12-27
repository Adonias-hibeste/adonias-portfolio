"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { langName, otherLangPath } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";

type Props = {
  name: string;
  home: string;
  nav: readonly { href: string; label: string }[];
  labels: { getInTouch: string; menu: string; close: string; mainNav: string; darkTheme: string };
};

/**
 * Sticky header: the name on the left; the links, the language switch, the theme switch
 * and a small "Get in touch" button on the right. Under 768 px they sit behind a menu button.
 */
export function HeaderBar({ name, home, nav, labels }: Props) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const other = otherLangPath(usePathname() ?? "/");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="page flex flex-wrap items-center gap-x-2 gap-y-2 py-3 sm:gap-x-3 md:gap-x-4 lg:gap-x-6">
        <Link href={home} className="card-title site-name mr-auto py-1">
          {name}
        </Link>
        <nav
          id={menuId}
          aria-label={labels.mainNav}
          className={`${open ? "block" : "hidden"} order-last basis-full md:order-none md:block md:basis-auto`}
        >
          <ul className="flex flex-col md:flex-row md:gap-x-4 lg:gap-x-6" onClick={() => setOpen(false)}>
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div
          className={`${open ? "flex" : "hidden"} order-last basis-full items-center gap-4 pb-2 md:order-none md:flex md:basis-auto md:gap-3 md:pb-0`}
        >
          {/* A plain link: each language has its own document, so the page loads again. */}
          <a href={other.href} lang={other.lang} hrefLang={other.lang} className="inline-block py-2">
            {langName[other.lang]}
          </a>
          <ThemeToggle label={labels.darkTheme} />
        </div>
        <Link href="#contact" className="button button-ink button-small">
          {labels.getInTouch}
        </Link>
        <button
          type="button"
          className="button button-secondary button-small md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? labels.close : labels.menu}
        </button>
      </div>
    </header>
  );
}
