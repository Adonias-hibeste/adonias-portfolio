/**
 * A page section: a heading, then the content.
 * With `split`, the heading sits in a left column and the content in a right column from 768 px up.
 */
export function Section({
  id,
  heading,
  split = false,
  children,
}: {
  id: string;
  heading: string;
  split?: boolean;
  children: React.ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`page section${split ? " grid gap-x-8 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" : ""}`}
    >
      <h2 id={headingId} className="section-heading">
        {heading}
      </h2>
      <div className={split ? undefined : "mt-6 md:mt-8"}>{children}</div>
    </section>
  );
}
