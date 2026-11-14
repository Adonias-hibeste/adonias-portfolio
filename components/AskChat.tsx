"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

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
  const logRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const idRef = useRef(1);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, waiting]);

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
    <section id="ask" className="border-t border-white/[0.06] bg-white/[0.015] px-5 py-24 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-14">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
          <span className="eyebrow">Ask me</span>
          <h2 className="reveal text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
            Skip the scrolling. Just ask.
          </h2>
          <p className="text-[17px] leading-relaxed text-muted">
            An AI assistant I built that knows my CV, projects and reviews. Ask what you&apos;d ask in a first call.
          </p>
          <ul className="mt-2 flex flex-col gap-3.5">
            {[
              "Answers only from my real CV and project write-ups",
              "Shows where each answer came from",
              "Says so when it doesn't know, instead of guessing",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[15px] leading-normal text-soft">
                <Icon name="check" size={20} className="mt-0.5 shrink-0 text-accent-2" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUGGESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={busy}
                onClick={() => ask(q)}
                className="chip min-h-10 cursor-pointer rounded-full px-3.5 text-sm"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="spin-border min-w-0 flex-[1_1_520px] rounded-3xl shadow-[0_30px_90px_-30px_rgba(245,158,11,0.3)]">
          <div className="flex flex-col overflow-hidden rounded-[22.5px] bg-[#111215]">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-[13px] border border-accent/30 bg-accent/[0.12] text-accent-2">
                <Icon name="spark" size={20} />
                <span className="absolute -bottom-px -right-px h-[11px] w-[11px] rounded-full border-2 border-[#121417] bg-accent" />
              </div>
              <div className="flex flex-col">
                <span className="text-[15px] font-semibold">Ask Adonias</span>
                <span className="text-xs text-muted">AI assistant · grounded in my CV</span>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              className="min-h-9 cursor-pointer rounded-[10px] border border-white/[0.12] px-3 text-[13px] text-soft hover:border-accent/50 hover:text-fg"
            >
              New chat
            </button>
          </div>

          <div ref={logRef} aria-live="polite" className="chat-log flex h-[400px] flex-col gap-3.5 overflow-y-auto p-5">
            {messages.map((m) =>
              m.role === "user" ? (
                <div
                  key={m.id}
                  className="msg-in max-w-[78%] self-end rounded-[16px_16px_4px_16px] bg-accent px-[15px] py-[11px] text-sm font-medium leading-normal text-accent-ink"
                >
                  {m.content}
                </div>
              ) : (
                <div key={m.id} className="msg-in flex max-w-[88%] items-start gap-2.5">
                  <BotAvatar />
                  <div
                    className={`flex flex-col gap-2.5 rounded-[4px_16px_16px_16px] border px-[15px] py-3 ${m.error ? "border-red-400/30 bg-red-400/[0.06]" : "border-white/[0.08] bg-white/[0.05]"}`}
                  >
                    <p className="text-sm leading-relaxed text-[#e4e4e7]">
                      {m.content}
                      {m.streaming && <span className="caret" aria-hidden="true" />}
                    </p>
                    {!m.streaming && m.sources && m.sources.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-muted">Source</span>
                        {m.sources.map((s) => (
                          <span key={s} className="tag border border-accent/25 text-accent-3">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ),
            )}
            {waiting && (
              <div className="flex items-center gap-2.5" aria-label="Assistant is typing">
                <BotAvatar />
                <div className="flex gap-[5px] rounded-[4px_16px_16px_16px] border border-white/[0.08] bg-white/[0.05] px-4 py-3.5">
                  <span className="pulse-dot h-[7px] w-[7px] rounded-full bg-muted" />
                  <span className="pulse-dot-2 h-[7px] w-[7px] rounded-full bg-muted" />
                  <span className="pulse-dot-3 h-[7px] w-[7px] rounded-full bg-muted" />
                </div>
              </div>
            )}
          </div>

          <form
            className="flex flex-col gap-2 border-t border-white/[0.08] px-5 pb-5 pt-4"
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
          >
            <label htmlFor="ask-input" className="text-xs text-muted">
              Your question
            </label>
            <div className="flex gap-2">
              <input
                id="ask-input"
                type="text"
                value={draft}
                maxLength={500}
                autoComplete="off"
                onChange={(e) => setDraft(e.target.value)}
                placeholder="e.g. Has he worked with Firebase?"
                className="min-h-12 min-w-0 flex-1 rounded-xl border border-white/[0.14] bg-black/35 px-4 text-[15px] text-fg placeholder:text-muted/70 focus:border-accent/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy || !draft.trim()}
                aria-label="Send question"
                className="btn btn-primary flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icon name="arrow" size={19} strokeWidth={2.2} />
              </button>
            </div>
          </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function BotAvatar() {
  return (
    <div
      aria-hidden="true"
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] border border-accent/30 bg-accent/[0.12] text-accent-2"
    >
      <Icon name="spark" size={15} />
    </div>
  );
}
