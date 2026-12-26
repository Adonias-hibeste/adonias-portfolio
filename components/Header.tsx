"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { nav, site } from "@/lib/site";

/**
 * Sticky header: the name on the left, the links and a small "Get in touch" button on the right.
 * Under 768 px the links sit behind a menu button.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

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
      <div className="page flex flex-wrap items-center gap-x-3 gap-y-2 py-3 md:gap-x-8">
        <Link href="/" className="card-title mr-auto py-1">
          {site.name}
        </Link>
        <nav
          id={menuId}
          aria-label="Main"
          className={`${open ? "block" : "hidden"} order-last basis-full md:order-none md:block md:basis-auto`}
        >
          <ul className="flex flex-col pb-1 md:flex-row md:gap-x-6 md:pb-0" onClick={() => setOpen(false)}>
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/#contact" className="button button-ink button-small">
          Get in touch
        </Link>
        <button
          type="button"
          className="button button-secondary button-small md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
