import { stack } from "@/lib/site";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-14" aria-hidden={hidden || undefined}>
      {stack.map((t) => (
        <li key={t} className="inline-flex items-center gap-14 whitespace-nowrap font-mono text-[15px] text-muted">
          {t}
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 rounded-[2px] bg-accent/60" />
        </li>
      ))}
    </ul>
  );
}

export function StackMarquee() {
  return (
    <section aria-label="Tech I work with" className="marquee-mask overflow-hidden border-t border-white/[0.06] py-7">
      <div className="marquee">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
