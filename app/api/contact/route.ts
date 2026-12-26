import { NextRequest } from "next/server";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// --- simple in-memory rate limit: 5 messages per hour per IP ---
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

/** One line of text: no line breaks, trimmed, cut to `max` characters. */
const line = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

/**
 * Sends a message from the contact form to the owner's inbox through the Resend mail API.
 * Needs RESEND_API_KEY. CONTACT_TO and CONTACT_FROM are optional.
 */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // The hidden field is filled only by automated senders. Answer as if it worked and send nothing.
  if (line(body.website, 200)) return json({ ok: true });

  const name = line(body.name, 100);
  const email = line(body.email, 200);
  const company = line(body.company, 100);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

  if (!name) return json({ error: "Please write your name." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Please write an email address I can reply to." }, 400);
  if (message.length < 10) return json({ error: "Please write a sentence or two about your project." }, 400);

  if (rateLimited(ip)) {
    return json({ error: "Several messages came from this connection in a short time. Please try again later." }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return json({ error: "The form is not connected to a mailbox yet." }, 503);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || site.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: [`Name: ${name}`, `Email: ${email}`, company && `Company: ${company}`, "", message].filter((l) => l !== "").join("\n"),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error("Contact mail failed", res.status, (await res.text().catch(() => "")).slice(0, 300));
      return json({ error: "The message could not be sent." }, 502);
    }
  } catch (err) {
    console.error("Contact mail error", err);
    return json({ error: "The message could not be sent." }, 502);
  }

  return json({ ok: true });
}
