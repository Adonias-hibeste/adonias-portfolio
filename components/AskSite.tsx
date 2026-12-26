import { assistant } from "@/lib/site";
import { AskChat } from "./AskChat";
import { Section } from "./Section";

/** "Ask this site": the assistant, near the top of the home page as live proof of the chatbot service. */
export function AskSite() {
  return (
    <Section id="ask" heading="Ask this site">
      <p className="secondary measure">{assistant.intro}</p>
      <div className="mt-6">
        <AskChat suggestions={assistant.suggestions} />
      </div>
      <p className="meta measure mt-3">{assistant.builtWith}</p>
    </Section>
  );
}
