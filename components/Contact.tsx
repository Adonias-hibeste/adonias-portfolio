import { Fragment } from "react";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getText } from "@/lib/text";
import { ContactForm } from "./ContactForm";
import { ProfileLinks } from "./ProfileLinks";

/**
 * Contact, as the closing band: the heading, one sentence, the email and the other links on the left,
 * and the message form in a card on the right.
 * The form sends from the site when a mail key is set. Without one it opens the visitor's email app.
 */
export function Contact({ lang = "en" }: { lang?: Lang }) {
  const t = getText(lang);
  const { contact } = t;
  const direct = Boolean(process.env.RESEND_API_KEY);
  // The address may break after a dot or before the @ on narrow screens.
  const [user, domain] = site.email.split("@");
  const parts = user.split(".");

  return (
    <section id="contact" aria-labelledby="contact-heading" className="band section">
      <div className="page grid gap-8 py-12 md:py-18 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 id="contact-heading" className="section-heading">
            {contact.heading}
          </h2>
          <p className="lead measure mt-4">{contact.sentence}</p>

          <dl className="mt-8 grid gap-6">
            <div>
              <dt className="label">{t.ui.email}</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="card-title">
                  {parts.map((part, i) => (
                    <Fragment key={part}>
                      {i < parts.length - 1 ? `${part}.` : part}
                      <wbr />
                    </Fragment>
                  ))}
                  {`@${domain}`}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label">{t.ui.helpsLabel}</dt>
              <dd className="mt-1">
                <ul className="list-disc pl-5">
                  {contact.helps.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="label">{t.ui.elsewhere}</dt>
              <dd className="medium">
                <ProfileLinks />
              </dd>
            </div>
          </dl>

          {site.links.booking && (
            <p className="mt-6">
              <a href={site.links.booking} rel="noopener noreferrer" className="button button-secondary">
                {t.ui.bookCall}
              </a>
            </p>
          )}
        </div>

        <div className="card">
          <ContactForm direct={direct} email={site.email} note={contact.formNote} t={t.form} lang={lang} />
        </div>
      </div>
    </section>
  );
}
