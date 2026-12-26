"use client";

import { useRef, useState } from "react";

type Values = { name: string; email: string; company: string; message: string; website: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "opened" | "failed";

const empty: Values = { name: "", email: "", company: "", message: "", website: "" };

function check(v: Values): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = "Please write your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "Please write an email address I can reply to.";
  if (v.message.trim().length < 10) errors.message = "Please write a sentence or two about your project.";
  return errors;
}

/**
 * The contact form. With `direct`, the message is sent from the site.
 * Without it, the form opens the visitor's email app with the message already written.
 */
export function ContactForm({ direct, email, note }: { direct: boolean; email: string; note: string }) {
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

    const found = check(values);
    setErrors(found);
    setProblem("");
    const first = (["name", "email", "message"] as const).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }

    if (!direct) {
      const lines = [values.message.trim(), "", values.name.trim(), values.company.trim()].filter((l, i) => i < 3 || l);
      const subject = `Project enquiry from ${values.name.trim()}`;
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
      setProblem((err as Error).message || "The message could not be sent.");
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status">
        <h3 className="card-title">Message sent</h3>
        <p className="secondary mt-2">
          Thank you, {values.name.trim()}. I&apos;ll reply to {values.email.trim()}.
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
            Send another message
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
      <h3 className="card-title">Send me a message</h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            Name
          </label>
          <input type="text" autoComplete="name" maxLength={100} {...field("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="label">
            Email
          </label>
          <input type="email" autoComplete="email" maxLength={200} {...field("email")} />
          {error("email")}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-company" className="label">
          Company (optional)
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
          What do you want to build?
        </label>
        <textarea rows={5} maxLength={4000} {...field("message")} />
        {error("message")}
      </div>

      {/* Left empty by people. A filled value marks an automated sender. */}
      <div hidden>
        <label htmlFor="contact-website">Website</label>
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
          {status === "sending" ? "Sending" : direct ? "Send message" : "Write it in your email app"}
        </button>
        <p className="meta">{note}</p>
      </div>

      <div aria-live="polite">
        {status === "failed" && (
          <p className="medium mt-4">
            {problem} You can also write to <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}
        {status === "opened" && (
          <p className="secondary mt-4">
            Your email app should now be open with the message ready to send. If nothing opened, write to{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
