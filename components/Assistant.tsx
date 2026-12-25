import Link from "next/link";
import { assistant } from "@/lib/site";
import { Section } from "./Section";

/** One sentence and a link. The assistant itself lives at /ask. */
export function Assistant() {
  return (
    <Section id="assistant" label="Assistant">
      <p className="measure">{assistant.sentence}</p>
      <p className="mt-3">
        <Link href="/ask" className="inline-block py-2">
          {assistant.link}
        </Link>
      </p>
    </Section>
  );
}
