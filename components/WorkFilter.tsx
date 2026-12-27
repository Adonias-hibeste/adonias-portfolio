"use client";

import { useState } from "react";

/**
 * The top of /work: the page title and the filter chips on the band, then the list. No totals are shown.
 * Choosing a chip changes the list at once, with no page reload. The chips are buttons, so they work by keyboard.
 */
export function WorkFilter({
  title,
  filterLabel,
  filters,
  items,
}: {
  title: string;
  filterLabel: string;
  /** Empty when there are too few projects to filter. */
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
            <div role="group" aria-label={filterLabel} className="mt-8 flex flex-wrap gap-2">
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
