"use client";

import { useState } from "react";
import { fill } from "@/lib/i18n";

/**
 * The top of /work: the page title and the filter chips on the band, then the list.
 * Choosing a chip changes the list at once, with no page reload. The chips are buttons, so they work by keyboard.
 */
export function WorkFilter({
  title,
  labels,
  filters,
  items,
}: {
  title: string;
  /** `showing` has {n} and {m} in it: the number shown and the number of projects. */
  labels: { filter: string; showing: string };
  filters: { key: string; label: string }[];
  items: { key: string; categories: string[]; node: React.ReactNode }[];
}) {
  const [active, setActive] = useState("all");
  const shown = items.filter((i) => active === "all" || i.categories.includes(active));

  return (
    <>
      <div className="band">
        <div className="page py-12">
          <h1 className="page-title">{title}</h1>
          {filters.length > 1 && (
            <div role="group" aria-label={labels.filter} className="mt-8 flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className="chip"
                  aria-pressed={active === f.key}
                  onClick={() => setActive(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
          <p className="meta mt-4" aria-live="polite">
            {fill(labels.showing, { n: shown.length, m: items.length })}
          </p>
        </div>
      </div>
      <ul className="page rows rows-wide mt-12 md:mt-18">
        {shown.map((i) => (
          <li key={i.key}>{i.node}</li>
        ))}
      </ul>
    </>
  );
}
