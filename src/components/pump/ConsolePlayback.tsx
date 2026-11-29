"use client";

import { useEffect, useRef, useState } from "react";
import type { TranscriptStep } from "@/content/pumpTrainer";

const outlineBtn =
  "inline-flex min-h-11 items-center rounded-xs border border-ink px-4 text-[0.9375rem] font-semibold transition-colors duration-150 hover:bg-ink hover:text-on-ink";

// Replays a recorded run of the console app, one command at a time. The output
// is real (captured from the program), not a re-implementation of it.
export function ConsolePlayback({
  menu,
  steps,
}: {
  menu: string;
  steps: TranscriptStep[];
}) {
  const [shown, setShown] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || shown === 0) return;
    const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" });
  }, [shown]);

  const next = steps[shown];
  const finished = shown >= steps.length;

  return (
    <div className="border border-ink bg-paper">
      <p className="truncate border-b border-rule px-4 py-2.5 font-mono text-[0.8125rem] text-ink-2">
        dotnet run · PumpSimConsole
      </p>

      <div
        ref={bodyRef}
        role="log"
        aria-live="polite"
        aria-label="Console output"
        className="max-h-80 overflow-auto px-4 py-3 font-mono text-[0.8125rem] leading-relaxed"
      >
        <pre className="whitespace-pre text-ink-2">{menu}</pre>
        {steps.slice(0, shown).map((s, i) => (
          <div key={i} className="mt-3">
            <div className="text-accent-ink">
              &gt; {s.input}{" "}
              <span className="text-ink-2">({s.label})</span>
            </div>
            <pre className="whitespace-pre">{s.output}</pre>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-rule px-3 py-3">
        <button
          type="button"
          onClick={() => setShown((n) => Math.min(n + 1, steps.length))}
          disabled={finished}
          className="inline-flex min-h-11 items-center rounded-xs border border-ink bg-ink px-4 text-[0.9375rem] font-semibold text-on-ink transition-colors duration-150 enabled:hover:border-accent-ink enabled:hover:bg-accent-ink disabled:cursor-default disabled:border-rule disabled:bg-transparent disabled:text-ink-2"
        >
          {finished
            ? "Session complete"
            : `Run option ${next.input}: ${next.label}`}
        </button>
        {!finished && shown < steps.length - 1 && (
          <button
            type="button"
            onClick={() => setShown(steps.length)}
            className={outlineBtn}
          >
            Run all
          </button>
        )}
        {shown > 0 && (
          <button
            type="button"
            onClick={() => setShown(0)}
            className={outlineBtn}
          >
            Reset
          </button>
        )}
        <span className="ml-auto font-mono text-[0.8125rem] text-ink-2">
          {shown} / {steps.length} commands
        </span>
      </div>
    </div>
  );
}
