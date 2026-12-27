import type { Layer } from "@/lib/content";

/**
 * How the parts of a product fit together: one row for each layer, from the people at the top
 * to the outside services at the bottom. It is a list, so it reads in order without seeing it.
 */
export function SystemDiagram({ layers, label, className = "" }: { layers: Layer[]; label: string; className?: string }) {
  if (layers.length === 0) return null;
  return (
    <ol aria-label={label} className={`system ${className}`}>
      {layers.map((l) => (
        <li key={l.name}>
          <p className="label">{l.name}</p>
          <ul>
            {l.parts.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
