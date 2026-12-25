import { howIWork } from "@/lib/site";
import { Section } from "./Section";

/** Four short points, one line each. The header's About link lands here. */
export function HowIWork() {
  return (
    <Section id="about" label="How I work">
      <ul className="rows measure">
        {howIWork.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </Section>
  );
}
