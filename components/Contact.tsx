import { Fragment } from "react";
import { contact, site } from "@/lib/site";
import { ProfileLinks } from "./ProfileLinks";
import { Section } from "./Section";

/** Contact: the heading, one sentence, the email as a large text link, then the other links. */
export function Contact() {
  // The address may break after a dot or before the @ on narrow screens.
  const [user, domain] = site.email.split("@");
  const parts = user.split(".");

  return (
    <Section id="contact" heading={contact.heading}>
      <p className="secondary measure">{contact.sentence}</p>
      <p className="mt-6">
        <a href={`mailto:${site.email}`} className="section-heading">
          {parts.map((part, i) => (
            <Fragment key={part}>
              {i < parts.length - 1 ? `${part}.` : part}
              <wbr />
            </Fragment>
          ))}
          {`@${domain}`}
        </a>
      </p>
      <ProfileLinks className="mt-6" />
    </Section>
  );
}
