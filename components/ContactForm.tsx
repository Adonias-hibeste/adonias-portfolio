"use client";

import { useRef, useState } from "react";
import { fill, type Lang } from "@/lib/i18n";
import type { FormText } from "@/lib/text";

type Values = { name: string; email: string; company: string; message: string; website: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "opened" | "failed";

const empty: Values = { name: "", email: "", company: "", message: "", website: "" };

function check(v: Values, t: FormText): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = t.errorName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = t.errorEmail;
  if (v.message.trim().length < 10) errors.message = t.errorMessage;
  return errors;
}

/**
 * The contact form. With `direct`, the message is sent from the site.
 * Without it, the form opens the visitor's email app with the message already written.
 */
export function ContactForm({
  direct,
  email,
  note,
  t,
  lang,
}: {
  direct: boolean;
  email: string;
  note: string;
  t: FormText;
  lang: Lang;
}) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const formRef = useRef<HTMLFormElement | null>(null);
  const doneRef = useRef<HTMLDivElement | null>(null);

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    const found = check(values, t);
    setErrors(found);
    setProblem("");
    const first = (["name", "email", "message"] as const).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }

    if (!direct) {
      const lines = [values.message.trim(), "", values.name.trim(), values.company.trim()].filter((l, i) => i < 3 || l);
      const subject = fill(t.subject, { name: values.name.trim() });
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: { error?: string } = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "");
      setStatus("sent");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch (err) {
      // The route answers in English. Other languages show their own sentence.
      setProblem((lang === "en" && (err as Error).message) || t.failed);
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status">
        <h3 className="card-title">{t.sentTitle}</h3>
        <p className="secondary mt-2">
          {fill(t.sentText, { name: values.name.trim(), email: values.email.trim() })}
        </p>
        <p className="mt-4">
          <button
            type="button"
            className="link-button"
            onClick={() => {
              setValues(empty);
              setStatus("idle");
            }}
          >
            {t.another}
          </button>
        </p>
      </div>
    );
  }

  const field = (key: "name" | "email" | "message") => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    required: true,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    className: "field mt-2",
  });
  const error = (key: "name" | "email" | "message") =>
    errors[key] && (
      <p id={`contact-${key}-error`} className="field-error mt-1">
        {errors[key]}
      </p>
    );

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      <h3 className="card-title">{t.title}</h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            {t.name}
          </label>
          <input type="text" autoComplete="name" maxLength={100} {...field("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="label">
            {t.email}
          </label>
          <input type="email" autoComplete="email" maxLength={200} {...field("email")} />
          {error("email")}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-company" className="label">
          {t.company}
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={100}
          value={values.company}
          onChange={set("company")}
          className="field mt-2"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="label">
          {t.message}
        </label>
        <textarea rows={5} maxLength={4000} {...field("message")} />
        {error("message")}
      </div>

      {/* Left empty by people. A filled value marks an automated sender. */}
      <div hidden>
        <label htmlFor="contact-website">{t.website}</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={set("website")}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="button button-primary" aria-disabled={status === "sending"}>
          {status === "sending" ? t.sending : direct ? t.send : t.writeInApp}
        </button>
        <p className="meta">{note}</p>
      </div>

      <div aria-live="polite">
        {status === "failed" && (
          <p className="medium mt-4">
            {problem} {t.alsoWrite} <a href={`mailto:${email}`}>{email}</a>
          </p>
        )}
        {status === "opened" && (
          <p className="secondary mt-4">
            {t.opened} <a href={`mailto:${email}`}>{email}</a>
          </p>
        )}
      </div>
    </form>
  );
}
