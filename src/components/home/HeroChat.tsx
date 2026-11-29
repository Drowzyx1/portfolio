"use client";

import { useEffect, useRef } from "react";
import { INVITATION, useGuideChat } from "@/components/chat/useGuideChat";
import { ChatThread, scrollToMessage } from "@/components/chat/ChatThread";

const notes = ["Runs on the Claude API", "Answers from this site's content"];

const starters = [
  "Hiring for front-end",
  "Show me mobile work",
  "What did he do at Spot Pet Insurance?",
];

const pad = "px-[clamp(1rem,2vw,1.75rem)]";

export function HeroChat() {
  const { messages, input, setInput, loading, error, send, sendMessage } =
    useGuideChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToMessage(scrollRef.current, messages.length - 1);
  }, [messages]);

  return (
    <section
      aria-labelledby="guide-title"
      className="corner-ticks border border-ink bg-sheet"
    >
      <div
        className={`grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-3.5 border-b border-ink py-5 ${pad}`}
      >
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full border-[1.5px] border-ink font-display text-[1.35rem] font-semibold"
        >
          A
        </span>
        <div>
          <h2
            id="guide-title"
            className="font-display text-[clamp(1.75rem,1.35rem+1vw,2.25rem)] leading-none font-semibold"
          >
            Ask the guide
          </h2>
          <p className="mt-1.5 max-w-[40rem] text-base text-pretty text-ink-2">
            {INVITATION}
          </p>
        </div>
        <ul className="col-span-full flex flex-wrap gap-x-4.5 gap-y-1.5 font-mono text-[0.8125rem] text-ink-2 min-[720px]:col-start-2 min-[720px]:-mt-1">
          {notes.map((note) => (
            <li key={note} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 shrink-0 border border-ink-2" />
              {note}
            </li>
          ))}
        </ul>
      </div>

      <div ref={scrollRef} className="max-h-[min(60dvh,34rem)] overflow-y-auto">
        <ChatThread messages={messages} loading={loading} error={error} />
      </div>

      <form onSubmit={sendMessage} className={`border-t border-ink pt-4.5 pb-5.5 ${pad}`}>
        <label htmlFor="guide-question" className="mb-2 block text-base font-semibold">
          Your question
        </label>
        <div className="flex">
          <input
            id="guide-question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            placeholder="Ask a question…"
            className="h-[3.375rem] min-w-0 flex-1 rounded-l-xs border border-r-0 border-ink bg-paper px-4 text-[1.0625rem] placeholder:text-ink-2 focus-visible:border-focus focus-visible:outline-offset-0"
          />
          {/* aria-disabled rather than disabled, so a focused button keeps focus while the guide answers. */}
          <button
            type="submit"
            aria-disabled={loading}
            className={`inline-flex h-[3.375rem] shrink-0 items-center gap-2.5 rounded-r-xs border px-5 leading-none font-semibold text-on-ink transition-colors duration-150 ${
              loading
                ? "cursor-not-allowed border-ink-2 bg-ink-2"
                : "border-ink bg-ink hover:border-accent-ink hover:bg-accent-ink"
            }`}
          >
            Ask
            <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0" aria-hidden="true">
              <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div
          role="group"
          aria-labelledby="guide-starters"
          className="mt-3.5 flex flex-wrap items-center gap-2"
        >
          <span id="guide-starters" className="mr-1 font-mono text-[0.8125rem] text-ink-2">
            Or try
          </span>
          {starters.map((starter) => (
            <button
              key={starter}
              type="button"
              onClick={() => send(starter)}
              aria-disabled={loading}
              className="min-h-11 rounded-xs border border-ink-2 px-3 py-1.5 text-left text-[0.9375rem] leading-[1.3] transition-colors duration-150 hover:border-ink hover:bg-paper aria-disabled:cursor-not-allowed aria-disabled:text-ink-2"
            >
              {starter}
            </button>
          ))}
        </div>
      </form>
    </section>
  );
}
