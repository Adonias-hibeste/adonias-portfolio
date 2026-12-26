"use client";

import { useState } from "react";

/**
 * The filter chips above the list on /work, and the list itself.
 * Choosing a chip changes the list at once, with no page reload. The chips are buttons, so they work by keyboard.
 */
export function WorkFilter({
  filters,
  items,
}: {
  filters: { key: string; label: string }[];
  items: { key: string; category: string | null; node: React.ReactNode }[];
}) {
  const [active, setActive] = useState("all");
  const shown = items.filter((i) => active === "all" || i.category === active);

  return (
    <>
      {filters.length > 1 && (
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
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
        Showing {shown.length} of {items.length} projects
      </p>
      <ul className="rows rows-wide mt-8">
        {shown.map((i) => (
          <li key={i.key}>{i.node}</li>
        ))}
      </ul>
    </>
  );
}
