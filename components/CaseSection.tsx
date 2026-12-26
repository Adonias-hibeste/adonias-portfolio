/** One section of a case study: a heading, then its content. */
export function CaseSection({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-18">
      <h2 className="section-heading">{heading}</h2>
      {children}
    </section>
  );
}
