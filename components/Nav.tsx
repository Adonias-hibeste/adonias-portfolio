"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "How I work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#reviews", label: "Reviews" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 text-fg hover:text-fg" onClick={() => setOpen(false)}>
          <Image
            src={site.avatar}
            alt={site.name}
            width={44}
            height={44}
            priority
            className="h-11 w-11 rounded-full border-2 border-accent/55 object-cover shadow-[0_0_0_3px_rgba(245,158,11,0.12)]"
          />
          <span className="text-base font-bold tracking-tight">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
          <a href="/#ask" className="inline-flex items-center gap-1.5 text-accent-3 hover:text-fg">
            <Icon name="spark" size={15} />
            Ask me
          </a>
          <a href="/#contact" className="btn btn-primary inline-flex min-h-10 items-center rounded-[10px] px-[18px] font-semibold">
            Start a project
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-fg md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/[0.06] px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {[...links, { href: "/#ask", label: "Ask me" }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/[0.06] py-4 text-lg text-soft hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-5 flex min-h-12 items-center justify-center rounded-xl font-semibold"
          >
            Start a project
          </a>
        </nav>
      )}
    </header>
  );
}
