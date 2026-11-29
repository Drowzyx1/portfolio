"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { INVITATION, useGuideChat } from "./useGuideChat";
import { ChatThread, scrollToMessage } from "./ChatThread";

export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { messages, input, setInput, loading, error, sendMessage } =
    useGuideChat();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    scrollToMessage(scrollRef.current, messages.length - 1);
  }, [messages, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // The home page has its own full-size guide chat, so the floating
  // widget only needs to appear once the visitor has navigated away.
  if (pathname === "/") return null;

  function close() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <div
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          // Tells NavMenu's document listener this Escape is already handled.
          e.preventDefault();
          close();
        }
      }}
      // Close when focus moves to something outside, so the panel never covers
      // the focused element. A click on plain page text (no relatedTarget) keeps it open.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      className={`fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6 ${
        open ? "left-4 sm:left-auto" : ""
      }`}
    >
      <section
        id="guide-panel"
        aria-labelledby="guide-panel-title"
        hidden={!open}
        // Following a link (e.g. a card's "View project") closes the panel so the
        // next page isn't covered. The conversation lives here, so it carries over.
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
        className="corner-ticks flex max-h-[min(34rem,calc(100dvh-7rem))] w-full flex-col border border-ink bg-sheet text-base sm:w-[26rem]"
      >
        <div className="flex items-start gap-3 border-b border-ink pt-1.5 pr-1.5 pl-4">
          <span
            aria-hidden="true"
            className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] border-ink font-display text-lg font-semibold"
          >
            A
          </span>
          <div className="flex-1 pt-2.5 pb-3">
            <h2
              id="guide-panel-title"
              className="font-display text-2xl leading-none font-semibold"
            >
              Ask the guide
            </h2>
            <p className="mt-1.5 text-sm text-pretty text-ink-2">{INVITATION}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close the guide"
            className="grid size-11 shrink-0 place-items-center text-ink-2 transition-colors duration-150 hover:text-ink"
          >
            <svg viewBox="0 0 14 14" className="size-3.5" aria-hidden="true">
              <path d="M1 1l12 12M13 1 1 13" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <ChatThread messages={messages} loading={loading} error={error} />
        </div>

        <form onSubmit={sendMessage} className="border-t border-ink px-4 pt-3 pb-4">
          <label htmlFor="guide-panel-question" className="mb-1.5 block text-sm font-semibold">
            Your question
          </label>
          <div className="flex">
            <input
              ref={inputRef}
              id="guide-panel-question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
              placeholder="Ask a question…"
              className="h-11 min-w-0 flex-1 rounded-l-xs border border-r-0 border-ink bg-paper px-3 placeholder:text-ink-2 focus-visible:border-focus focus-visible:outline-offset-0"
            />
            {/* aria-disabled rather than disabled, so a focused button keeps focus while the guide answers. */}
            <button
              type="submit"
              aria-disabled={loading}
              className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-r-xs border px-4 leading-none font-semibold text-on-ink transition-colors duration-150 ${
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
        </form>
      </section>

      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="guide-panel"
        className="relative inline-flex min-h-12 items-center gap-2.5 rounded-xs bg-ink pr-4 pl-3 font-display text-xl leading-none font-semibold text-on-ink transition-colors duration-150 before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-accent hover:bg-accent-ink"
      >
        <span
          aria-hidden="true"
          className="grid size-6.5 place-items-center border-[1.5px] border-current text-base font-bold"
        >
          A
        </span>
        Ask the guide
      </button>
    </div>
  );
}
