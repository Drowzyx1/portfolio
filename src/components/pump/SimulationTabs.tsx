"use client";

import { useRef, useState } from "react";
import type { PumpTrainer, TranscriptStep } from "@/content/pumpTrainer";
import { ConsolePlayback } from "./ConsolePlayback";
import { SceneRecreation } from "./SceneRecreation";

type TabId = "unity" | "console";

const tabs: { id: TabId; label: string }[] = [
  { id: "unity", label: "Unity · recreated" },
  { id: "console", label: "Console · recorded" },
];

export function SimulationTabs({
  menu,
  steps,
  recreation,
}: {
  menu: string;
  steps: TranscriptStep[];
  recreation: PumpTrainer["recreation"];
}) {
  const [active, setActive] = useState<TabId>("unity");
  const refs = useRef<Record<TabId, HTMLButtonElement | null>>({
    unity: null,
    console: null,
  });

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next: TabId = active === "unity" ? "console" : "unity";
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="corner-ticks border border-ink bg-sheet">
      <div
        role="tablist"
        aria-label="Simulation views"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 border-b border-ink sm:flex"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            role="tab"
            id={`sim-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`sim-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            type="button"
            onClick={() => setActive(t.id)}
            className={`min-h-12 border-t-[3px] border-r border-r-rule px-4 pb-[3px] text-[0.9375rem] leading-tight font-semibold transition-colors duration-150 max-sm:last:border-r-0 ${
              active === t.id
                ? "border-t-accent bg-ink text-on-ink"
                : "border-t-transparent hover:bg-paper"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="sim-panel-unity"
        aria-labelledby="sim-tab-unity"
        hidden={active !== "unity"}
        className="p-3 sm:p-5"
      >
        <SceneRecreation {...recreation} />
        <p className="mt-4 max-w-[80ch] text-[0.9375rem] text-ink-2">
          A web recreation of the Unity scene&apos;s valve, gauge, access panel, filter
          socket, and guided procedure, built from the scripts&apos; real logic and values
          (3,000 PSI max, 800 PSI per second, a panel that swings 100° at 180° per
          second, a 1 PSI safe level). Follow the checklist, or try breaking it: pull
          the old filter while the gauge is still high and the mistake tracker fires a
          warning and a burst of sparks from a pool. The procedure manager is
          event-driven, as in the final code: its step-check counter only moves when a
          valve, the pressure, the door, or the socket changes. The checklist and
          summary mirror ProcedureUI. The Unity scene itself runs in the editor and
          isn&apos;t hosted here.
        </p>
      </div>

      <div
        role="tabpanel"
        id="sim-panel-console"
        aria-labelledby="sim-tab-console"
        hidden={active !== "console"}
        className="p-3 sm:p-5"
      >
        <ConsolePlayback menu={menu} steps={steps} />
        <p className="mt-4 max-w-[80ch] text-[0.9375rem] text-ink-2">
          Real output from the Milestone 1 console model, replayed one command at a
          time. Close the valve and both the pressure system and the logger react,
          without the valve knowing about either.
        </p>
      </div>
    </div>
  );
}
