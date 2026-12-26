/** The flow line: three to five small bordered steps showing how the system works. */
export function Flow({
  steps,
  label = "How it works",
  large = false,
  className = "",
}: {
  steps: string[];
  label?: string;
  large?: boolean;
  className?: string;
}) {
  if (steps.length === 0) return null;
  return (
    <ol aria-label={label} className={`flow${large ? " flow-large" : ""} ${className}`}>
      {steps.map((step) => (
        <li key={step}>
          <span className="chip">{step}</span>
        </li>
      ))}
    </ol>
  );
}
