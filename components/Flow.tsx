/** The flow line: three to five small bordered steps showing how the system works. */
export function Flow({ steps, large = false, className = "" }: { steps: string[]; large?: boolean; className?: string }) {
  if (steps.length === 0) return null;
  return (
    <ol aria-label="How it works" className={`flow${large ? " flow-large" : ""} ${className}`}>
      {steps.map((step) => (
        <li key={step}>
          <span className="chip">{step}</span>
        </li>
      ))}
    </ol>
  );
}
