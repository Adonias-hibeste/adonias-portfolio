"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import type { ChatText } from "@/lib/text";

type Source = { label: string; href?: string };

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  streaming?: boolean;
  error?: boolean;
};

type Props = {
  name: string;
  scope: string;
  greeting: string;
  suggestions: readonly string[];
  placeholder: string;
  privacy: string;
  /** The small round photo in the title bar, when the file exists. */
  avatar: string | null;
  /** The language of the page. The assistant answers in it. */
  lang: Lang;
  t: ChatText;
};

/** Reads the sources header. Each source is a label and, when there is one, a place to check it. */
function readSources(header: string | null): Source[] {
  try {
    const parsed: unknown = JSON.parse(decodeURIComponent(header ?? "%5B%5D"));
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((s) => (typeof s === "string" ? { label: s } : (s as Source)))
      .filter((s) => typeof s?.label === "string" && s.label);
  } catch {
    return [];
  }
}

/**
 * The chat window: a title bar with a photo and a "Live" mark, the conversation with suggested questions,
 * and the question box. Answers arrive word by word, each with the sources it came from.
 */
export function AskChat({ name, scope, greeting, suggestions, placeholder, privacy, avatar, lang, t }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);
  const idRef = useRef(1);

  useEffect(() => () => abortRef.current?.abort(), []);

  // Keep the newest words in view. Only the conversation scrolls, never the page.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = messages.length === 0 && !waiting ? 0 : log.scrollHeight;
  }, [messages, waiting]);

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
    setAnnouncement("");

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history, lang }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const text = await res.text().catch(() => "");
        throw new Error(text || t.wrong);
      }

      const sources = readSources(res.headers.get("X-Sources"));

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
      if (!finalText) throw new Error(t.noAnswer);
      setMessages((m) =>
        m.map((msg) => (msg.id === botId ? { ...msg, content: finalText, streaming: false, sources } : msg)),
      );
      setAnnouncement(finalText);
    } catch (err) {
      setWaiting(false);
      if ((err as Error).name === "AbortError") {
        // Stopped by the visitor: keep the words that arrived, and drop an answer that never started.
        setMessages((m) =>
          m
            .filter((msg) => msg.id !== botId || msg.content.trim())
            .map((msg) => (msg.id === botId ? { ...msg, streaming: false } : msg)),
        );
        return;
      }
      const problem = (err as Error).message || t.wrong;
      setMessages((m) => [
        ...m.filter((msg) => msg.id !== botId),
        { id: botId, role: "assistant", error: true, content: problem },
      ]);
      setAnnouncement(problem);
    } finally {
      setBusy(false);
      setWaiting(false);
    }
  }

  function stop() {
    abortRef.current?.abort();
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setDraft("");
    setBusy(false);
    setWaiting(false);
    setAnnouncement("");
  }

  const started = messages.length > 0 || waiting;

  return (
    <div className="card chat">
      <div className="chat-head">
        {avatar && <Image src={avatar} alt="" width={48} height={48} className="chat-avatar" />}
        <div>
          <p className="card-title">{name}</p>
          <p className="meta">{scope}</p>
        </div>
        <span className="chip chat-live">
          <span className="dot" aria-hidden="true" />
          {t.live}
        </span>
      </div>

      <div ref={logRef} className="chat-log" role="region" aria-label={t.conversation} tabIndex={0}>
        <ol className="grid gap-6">
          <li>
            <p className="meta">{t.assistant}</p>
            <p className="bubble mt-1">{greeting}</p>
          </li>
          {messages.map((m) => (
            <li key={m.id} className={m.role === "user" ? "msg-user" : undefined}>
              <p className="meta">{m.role === "user" ? t.you : m.error ? t.problem : t.assistant}</p>
              <p className="bubble mt-1 whitespace-pre-wrap">{m.content}</p>
              {!m.streaming && m.sources && m.sources.length > 0 && (
                <ul aria-label={t.sources} className="mt-3 flex flex-wrap items-center gap-2">
                  <li className="meta" aria-hidden="true">
                    {t.sources}
                  </li>
                  {m.sources.map((s) => (
                    <li key={s.label}>
                      {s.href ? (
                        <Link href={s.href} className="chip">
                          {s.label}
                        </Link>
                      ) : (
                        <span className="chip">{s.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          {waiting && (
            <li>
              <p className="meta">{t.assistant}</p>
              <p className="bubble secondary mt-1">
                <span className="typing" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                {t.looking}
              </p>
            </li>
          )}
        </ol>

        <p className="meta mt-6">{started ? t.more : t.pick}</p>
        <ul aria-label={t.suggested} className="mt-2 flex flex-wrap gap-2">
          {suggestions.map((q) => (
            <li key={q}>
              <button type="button" aria-disabled={busy} onClick={() => ask(q)} className="chip">
                {q}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Read out once, when the whole answer has arrived. */}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <form
        className="chat-foot"
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        <label htmlFor="ask-input" className="sr-only">
          {t.yourQuestion}
        </label>
        <div className="flex gap-3">
          <input
            id="ask-input"
            type="text"
            value={draft}
            maxLength={500}
            autoComplete="off"
            enterKeyHint="send"
            onChange={(e) => setDraft(e.target.value)}
            placeholder={placeholder}
            className="field min-w-0 flex-1"
          />
          {busy ? (
            <button type="button" onClick={stop} className="button button-secondary">
              {t.stop}
            </button>
          ) : (
            <button type="submit" className="button button-primary">
              {t.ask}
            </button>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6">
          <p className="meta py-2">{privacy}</p>
          {started && (
            <button type="button" onClick={reset} className="link-button meta">
              {t.newChat}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
