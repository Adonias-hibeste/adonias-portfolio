/** A home page section: a small sentence-case label, then the content. */
export function Section({
  id,
  label,
  wide = false,
  children,
}: {
  id: string;
  label: string;
  /** Extra space above, for the sections around the work. */
  wide?: boolean;
  children: React.ReactNode;
}) {
  const labelId = `${id}-label`;
  return (
    <section id={id} aria-labelledby={labelId} className={`page section${wide ? " section-wide" : ""}`}>
      <h2 id={labelId} className="label mb-6 md:mb-8">
        {label}
      </h2>
      {children}
    </section>
  );
}
