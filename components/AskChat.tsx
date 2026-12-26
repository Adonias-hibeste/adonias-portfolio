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

/** The assistant panel: a "Live" mark, the conversation, three suggested questions and the input. */
export function AskChat({ suggestions }: { suggestions: readonly string[] }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const idRef = useRef(1);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(raw: string) {
    const question = raw.trim();
    if (!question || busy) return;

    const history = messages.filter((m) => !m.error).map((m) => ({ role: m.role, content: m.content }));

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
    setMessages([]);
    setDraft("");
    setBusy(false);
    setWaiting(false);
  }

  const started = messages.length > 0 || waiting;

  return (
    <div className="panel">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="secondary">Ask about my projects, skills, experience or availability.</p>
        <span className="chip">Live</span>
      </div>

      <div aria-live="polite">
        {started && (
          <ol className="rows measure mt-6">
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
        )}
      </div>

      <ul aria-label="Suggested questions" className="mt-6 flex flex-wrap gap-2">
        {suggestions.map((q) => (
          <li key={q}>
            <button type="button" disabled={busy} onClick={() => ask(q)} className="chip">
              {q}
            </button>
          </li>
        ))}
      </ul>

      <form
        className="mt-6"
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
          <button type="submit" disabled={busy || !draft.trim()} className="button button-secondary">
            Ask
          </button>
        </div>
      </form>

      {started && (
        <p className="mt-4">
          <button type="button" onClick={reset} className="link-button">
            Start a new chat
          </button>
        </p>
      )}
    </div>
  );
}
