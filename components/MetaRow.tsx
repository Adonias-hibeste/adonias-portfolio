/** The meta row under a title: short labelled facts. An empty fact is left out. */
export function MetaRow({ items }: { items: [label: string, value: string][] }) {
  const shown = items.filter(([, value]) => value);
  if (shown.length === 0) return null;
  return (
    <dl className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
      {shown.map(([label, value]) => (
        <div key={label}>
          <dt className="label">{label}</dt>
          <dd className="medium mt-1">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
