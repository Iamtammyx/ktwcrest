"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/lib/content";
import { classify, matchAnswer, suggestedQuestions } from "@/lib/chatbot";

const WA_GREEN = "#1f9e4f";

const GREETING =
  "Hello. I can answer common questions about our services, process, pricing and location — or connect you with a consultant on WhatsApp.";

type Msg = {
  id: number;
  role: "bot" | "user";
  text: string;
  /** Render a "Talk to a consultant on WhatsApp" action under this message. */
  human?: boolean;
};

function waUrl(text: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/**
 * On-page FAQ assistant (client-side keyword matching from lib/chatbot.ts)
 * with a hand-over to a person on WhatsApp.
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { id: 0, role: "bot", text: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const idRef = useRef(1);
  const lastUser = useRef("");
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const nextId = () => idRef.current++;
  const push = (m: Omit<Msg, "id">) =>
    setMessages((prev) => [...prev, { id: nextId(), ...m }]);

  // Keep the latest message in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 120);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  function close() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  function openWhatsApp(prefill?: string) {
    const body =
      (prefill ?? lastUser.current).trim() || "Hi KTW Crest, I have a question.";
    window.open(waUrl(body), "_blank", "noopener,noreferrer");
  }

  function respond(text: string) {
    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      const kind = classify(text);

      if (kind === "greeting") {
        push({ role: "bot", text: "Hello. How can I help you today?" });
        return;
      }
      if (kind === "thanks") {
        push({ role: "bot", text: "You're welcome. Is there anything else I can help with?" });
        return;
      }
      if (kind === "human") {
        push({
          role: "bot",
          text: "Of course — you can reach a senior consultant directly on WhatsApp.",
          human: true,
        });
        return;
      }

      const entry = matchAnswer(text);
      push(
        entry
          ? { role: "bot", text: entry.a }
          : {
              role: "bot",
              text: "I don't have a confident answer for that one, but a senior consultant can help you directly.",
              human: true,
            },
      );
    }, 500);
    timers.current.push(t);
  }

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    lastUser.current = trimmed;
    push({ role: "user", text: trimmed });
    setInput("");
    respond(trimmed);
  }

  const showSuggestions = messages.length <= 1 && !typing;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="Questions about KTW Crest"
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="flex h-[32rem] max-h-[calc(100dvh-6.5rem)] w-[calc(100vw-2rem)] max-w-[23rem] animate-[chat-in_180ms_ease-out] flex-col overflow-hidden rounded-[6px] border border-line bg-white shadow-[0_24px_60px_-20px_rgba(15,30,41,0.4)]"
        >
          {/* Header */}
          <div className="on-dark flex items-start gap-3 bg-navy-900 px-5 py-4">
            <div className="min-w-0 flex-1">
              <p className="font-display text-[0.9375rem] font-semibold text-white">
                Questions about {site.name}
              </p>
              <p className="mt-0.5 text-[0.8125rem] text-white/70">
                Instant answers, or a person on WhatsApp
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close questions panel"
              className="-mr-1 grid h-8 w-8 place-items-center rounded-[3px] text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-bronze-light"
            >
              <CloseGlyph />
            </button>
          </div>

          {/* Messages */}
          <div
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.map((m) =>
              m.role === "bot" ? (
                <div key={m.id} className="flex flex-col items-start gap-2">
                  <p className="max-w-[90%] rounded-[6px] bg-paper px-3.5 py-2.5 text-[0.9375rem] leading-relaxed text-charcoal">
                    {m.text}
                  </p>
                  {m.human && (
                    <button
                      type="button"
                      onClick={() => openWhatsApp()}
                      className="inline-flex items-center gap-2 rounded-[3px] border border-line bg-white px-3.5 py-2 font-display text-[0.875rem] font-semibold text-navy-900 transition-colors hover:border-navy-900"
                    >
                      <WhatsAppGlyph className="h-4 w-4" style={{ color: WA_GREEN }} />
                      Talk to a consultant on WhatsApp
                    </button>
                  )}
                </div>
              ) : (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[90%] rounded-[6px] bg-teal-700 px-3.5 py-2.5 text-[0.9375rem] leading-relaxed text-white">
                    {m.text}
                  </p>
                </div>
              ),
            )}

            {typing && (
              <div
                className="flex w-14 items-center gap-1 rounded-[6px] bg-paper px-3.5 py-3 text-ink-soft"
                aria-label="Typing"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-current opacity-60"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            )}

            {showSuggestions && (
              <div className="pt-1">
                <p className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  Common questions
                </p>
                <ul className="mt-2 border-t border-line-soft">
                  {suggestedQuestions.map((q) => (
                    <li key={q} className="border-b border-line-soft">
                      <button
                        type="button"
                        onClick={() => send(q)}
                        className="w-full py-2.5 text-left text-[0.9375rem] text-teal-700 transition-colors hover:text-navy-900"
                      >
                        {q}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Persistent human handover */}
          <button
            type="button"
            onClick={() => openWhatsApp()}
            className="flex items-center justify-center gap-2 border-t border-line py-2.5 text-[0.8125rem] text-ink-soft transition-colors hover:text-navy-900"
          >
            <WhatsAppGlyph className="h-3.5 w-3.5" style={{ color: WA_GREEN }} />
            Prefer a person? Chat on WhatsApp
          </button>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-line px-3 py-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question"
              aria-label="Your question"
              className="h-10 min-w-0 flex-1 rounded-[3px] border border-line bg-white px-3 text-[0.9375rem] text-charcoal outline-none transition-colors placeholder:text-ink-soft/70 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] bg-navy-900 text-white transition-colors hover:bg-teal-700"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? "Close questions panel" : "Ask a question"}
        aria-expanded={open}
        className="on-dark inline-flex h-12 items-center gap-2.5 rounded-[4px] bg-navy-900 px-4 font-display text-[0.875rem] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(15,30,41,0.6)] ring-1 ring-white/25 transition-colors hover:bg-teal-700"
      >
        {open ? <CloseGlyph /> : <ChatGlyph />}
        <span className="hidden sm:inline">{open ? "Close" : "Questions?"}</span>
      </button>
    </div>
  );
}

function ChatGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  );
}

function CloseGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function WhatsAppGlyph({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}
