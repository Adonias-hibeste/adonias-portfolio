"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  streaming?: boolean;
  error?: boolean;
};

const GREETING: Message = {
  id: 0,
  role: "assistant",
  content:
    "Hi! I'm Adonias's portfolio assistant. Ask about his projects, skills, experience or availability. I only answer from his CV and project write-ups.",
};

const SUGGESTIONS = [
  "What has he shipped?",
  "Does he build AI agents?",
  "Is he available?",
  "Which time zone?",
  "Has he used Firebase?",
  "What's his tech stack?",
];

export function AskChat() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const idRef = useRef(1);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(raw: string) {
    const question = raw.trim();
    if (!question || busy) return;

    const history = messages
      .filter((m) => m.id !== 0 && !m.error)
      .map((m) => ({ role: m.role, content: m.content }));

    const userMsg: Message = { id: idRef.current++, role: "user", content: question };
    const botId = idRef.current++;
    setMessages((m) => [...m, userMsg]);
    setDraft("");
    setBusy(true);
    setWaiting(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const text = await res.text().catch(() => "");
        throw new Error(text || "Something went wrong.");
      }

      let sources: string[] = [];
      try {
        sources = JSON.parse(decodeURIComponent(res.headers.get("X-Sources") ?? "%5B%5D"));
      } catch {
        sources = [];
      }

      setWaiting(false);
      setMessages((m) => [...m, { id: botId, role: "assistant", content: "", streaming: true }]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        const snapshot = text;
        setMessages((m) => m.map((msg) => (msg.id === botId ? { ...msg, content: snapshot } : msg)));
      }

      const finalText = text.trim();
      if (!finalText) throw new Error("No answer came back. Please try asking again.");
      setMessages((m) =>
        m.map((msg) => (msg.id === botId ? { ...msg, content: finalText, streaming: false, sources } : msg)),
      );
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setWaiting(false);
      setMessages((m) => [
        ...m.filter((msg) => msg.id !== botId),
        {
          id: botId,
          role: "assistant",
          error: true,
          content: (err as Error).message || "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setBusy(false);
      setWaiting(false);
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([GREETING]);
    setDraft("");
    setBusy(false);
    setWaiting(false);
  }

  return (
    <section aria-label="Conversation" className="measure mt-12 md:mt-18">
      <ol aria-live="polite" className="rows">
        {messages.map((m) => (
          <li key={m.id}>
            <p className="meta">{m.role === "user" ? "You" : m.error ? "Problem" : "Assistant"}</p>
            <p className="whitespace-pre-wrap">{m.content}</p>
            {!m.streaming && m.sources && m.sources.length > 0 && (
              <p className="meta mt-1">Source: {m.sources.join(", ")}</p>
            )}
          </li>
        ))}
        {waiting && (
          <li>
            <p className="meta">Assistant</p>
            <p className="secondary">Looking through the CV and project write-ups.</p>
          </li>
        )}
      </ol>

      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        <label htmlFor="ask-input" className="label">
          Your question
        </label>
        <div className="mt-2 flex flex-wrap gap-3">
          <input
            id="ask-input"
            type="text"
            value={draft}
            maxLength={500}
            autoComplete="off"
            onChange={(e) => setDraft(e.target.value)}
            placeholder="For example: has he worked with Firebase?"
            className="field min-w-0 flex-1 basis-[16rem]"
          />
          <button type="submit" disabled={busy || !draft.trim()} className="button">
            Ask
          </button>
        </div>
      </form>

      <h2 className="label mt-8">Questions to try</h2>
      <ul className="mt-1 flex flex-wrap gap-x-6">
        {SUGGESTIONS.map((q) => (
          <li key={q}>
            <button type="button" disabled={busy} onClick={() => ask(q)} className="link-button">
              {q}
            </button>
          </li>
        ))}
      </ul>

      {messages.length > 1 && (
        <p className="mt-6">
          <button type="button" onClick={reset} className="link-button">
            Start a new chat
          </button>
        </p>
      )}
    </section>
  );
}
