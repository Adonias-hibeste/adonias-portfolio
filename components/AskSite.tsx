import { assistant } from "@/lib/site";
import { AskChat } from "./AskChat";

/**
 * "Ask this site": the assistant, as live proof of the chatbot service.
 * The heading continues the facts band, and the chat window sits half on the band and half on the page.
 */
export function AskSite() {
  return (
    <section id="ask" aria-labelledby="ask-heading">
      <div className="band ask-head">
        <div className="page pt-12 md:pt-18">
          <h2 id="ask-heading" className="section-heading">
            Ask this site
          </h2>
          <p className="lead measure mt-4">{assistant.intro}</p>
        </div>
      </div>
      <div className="page ask-window">
        <AskChat
          name={assistant.name}
          scope={assistant.scope}
          greeting={assistant.greeting}
          suggestions={assistant.suggestions}
          placeholder={assistant.placeholder}
          privacy={assistant.privacy}
        />
        <p className="meta measure mt-3">{assistant.builtWith}</p>
      </div>
    </section>
  );
}
