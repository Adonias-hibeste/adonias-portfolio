import { Fragment } from "react";
import { contact, site } from "@/lib/site";
import { ProfileLinks } from "./ProfileLinks";
import { Section } from "./Section";

/** One sentence, the email as a large text link, the one filled button, then the other links. */
export function Contact() {
  // The address may break after a dot or before the @ on narrow screens.
  const [user, domain] = site.email.split("@");
  const parts = user.split(".");

  return (
    <Section id="contact" label="Contact" wide>
      <p className="measure secondary">{contact.sentence}</p>
      <p className="mt-6">
        <a href={`mailto:${site.email}`} className="statement">
          {parts.map((part, i) => (
            <Fragment key={part}>
              {i < parts.length - 1 ? `${part}.` : part}
              <wbr />
            </Fragment>
          ))}
          {`@${domain}`}
        </a>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`} className="button">
          Email me
        </a>
        <ProfileLinks email={false} />
      </div>
    </Section>
  );
}
