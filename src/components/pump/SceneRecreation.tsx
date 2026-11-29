"use client";

import { useEffect, useRef, useState } from "react";
import type { PumpTrainer } from "@/content/pumpTrainer";

// A browser recreation of the Unity scene. It mirrors the logic of Valve.Interact, Door.Interact
// and Door.FixedUpdate, PressureSystem.Update, Gauge.UpdateNeedle, Grabbable, FilterSocket,
// MistakeTracker, SparkEffects (the object pool), the event-driven ProcedureManager, and the checklist,
// warning, and summary text from ProcedureUI, using the same constants and step rules.
// It is not a build of the Unity project.

type Recreation = PumpTrainer["recreation"];
type Step = Recreation["steps"][number];

type FilterId = "old-filter" | "new-filter";
type Place = "socket" | "floor" | "held";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "old-filter", label: "Old filter (clogged)" },
  { id: "new-filter", label: "New filter" },
];

// How long a spark burst plays before the effect is returned to the pool. The real value is
// the particle system's lifetime, which this recreation doesn't know, so it's an estimate.
const SPARK_SECONDS = 1.2;

type Sim = {
  valveOpen: boolean;
  psi: number;
  doorOpen: boolean;
  doorAngle: number;
  t: number; // seconds since the procedure started (Time.time)
  index: number; // ProcedureManager's current step
  stepStart: number;
  times: number[];
  filters: Record<FilterId, Place>;
  mistakes: string[];
  poolCreated: number; // ObjectPool.CountAll
  sparkRelease: number[]; // sim times when each playing effect goes back to the pool
  burst: number; // bumps on each spark burst, to restart the animation
  checks: number; // how many times ProcedureManager.CheckCurrentStep has run
  stepsStarted: number; // OnStepStarted events fired
};

// FilterSocket.Start inserts the starting part, and the new filter sits loose.
const freshSim = (maxPsi: number): Sim => ({
  valveOpen: true,
  psi: maxPsi,
  doorOpen: false,
  doorAngle: 0,
  t: 0,
  index: 0,
  stepStart: 0,
  times: [],
  filters: { "old-filter": "socket", "new-filter": "floor" },
  mistakes: [],
  poolCreated: 0,
  sparkRelease: [],
  burst: 0,
  checks: 0,
  stepsStarted: 1, // Start() fires OnStepStarted for step 1
});

const snapshot = (s: Sim): Sim => ({
  ...s,
  times: [...s.times],
  filters: { ...s.filters },
  mistakes: [...s.mistakes],
  sparkRelease: [...s.sparkRelease],
});

// FilterSocket.CurrentPartId
const socketPartId = (s: Sim): string =>
  (Object.keys(s.filters) as FilterId[]).find((id) => s.filters[id] === "socket") ?? "";

// Mathf.MoveTowards (also fine for one-axis Quaternion.RotateTowards)
const moveTowards = (current: number, target: number, maxDelta: number) =>
  Math.abs(target - current) <= maxDelta
    ? target
    : current + Math.sign(target - current) * maxDelta;

// Point on a circle, with 0 degrees pointing straight up and angles running clockwise.
const polar = (cx: number, cy: number, r: number, deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.sin(rad), cy - r * Math.cos(rad)] as const;
};

// TrainingStep.IsComplete
function isComplete(step: Step, sim: Sim): boolean {
  switch (step.kind) {
    case "door":
      return sim.doorOpen === step.mustBeOpen;
    case "valve":
      return sim.valveOpen === step.mustBeOpen;
    case "pressureBelow":
      return sim.psi <= step.maxPsi;
    case "partInSocket":
      return socketPartId(sim) === step.requiredPartId;
  }
}

// ProcedureManager.CheckCurrentStep: the manager calls this only when a valve, the pressure, the
// door, or the socket changes. It loops, so several steps can complete in one check.
function checkCurrentStep(s: Sim, steps: Step[]) {
  s.checks += 1;
  while (s.index < steps.length && isComplete(steps[s.index], s)) {
    s.times.push(s.t - s.stepStart);
    s.stepStart = s.t;
    s.index += 1;
    if (s.index < steps.length) s.stepsStarted += 1; // otherwise OnProcedureComplete fires
  }
}

// ProcedureManager.Start: fire OnStepStarted for step 1, then check once.
function startSim(maxPsi: number, steps: Step[]): Sim {
  const s = freshSim(maxPsi);
  checkCurrentStep(s, steps);
  return s;
}

function FilterGlyph({ cx, cy, id }: { cx: number; cy: number; id: FilterId }) {
  const clogged = id === "old-filter";
  return (
    <g>
      <rect
        x={cx - 17}
        y={cy - 24}
        width="34"
        height="48"
        rx="2"
        className={clogged ? "fill-ink-2 stroke-ink" : "fill-sheet stroke-ink"}
        strokeWidth="2"
      />
      {[-12, -2, 8].map((dy) => (
        <line
          key={dy}
          x1={cx - 13}
          x2={cx + 13}
          y1={cy + dy}
          y2={cy + dy}
          className={clogged ? "stroke-paper" : "stroke-ink-2"}
          strokeWidth="2"
        />
      ))}
    </g>
  );
}

export function SceneRecreation({
  maxPsi,
  psiPerSecond,
  sweepDegrees,
  closedAngle,
  doorOpenAngle,
  doorDegreesPerSecond,
  safePsi,
  acceptsPartId,
  steps,
}: Recreation) {
  const sim = useRef<Sim>(startSim(maxPsi, steps));
  const [view, setView] = useState<Sim>(() => startSim(maxPsi, steps));
  const [toggles, setToggles] = useState(0);
  const [pressureEvents, setPressureEvents] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const s = sim.current;
      s.t += dt;
      let changed = false;

      // PressureSystem.Update: move toward maxPsi (valve open) or 0 (closed), and only
      // raise OnPressureChanged when the value actually changes.
      const nextPsi = moveTowards(s.psi, s.valveOpen ? maxPsi : 0, psiPerSecond * dt);
      if (Math.abs(nextPsi - s.psi) > 1e-6) {
        s.psi = nextPsi;
        setPressureEvents((n) => n + 1);
        checkCurrentStep(s, steps); // ProcedureManager.HandlePressure
        changed = true;
      }

      // Door.FixedUpdate: rotate toward the open or closed target.
      const nextAngle = moveTowards(
        s.doorAngle,
        s.doorOpen ? doorOpenAngle : 0,
        doorDegreesPerSecond * dt,
      );
      if (nextAngle !== s.doorAngle) {
        s.doorAngle = nextAngle;
        changed = true;
      }

      // SparkEffects.ReleaseWhenDone: a finished effect goes back to the pool.
      if (s.sparkRelease.some((r) => r <= s.t)) {
        s.sparkRelease = s.sparkRelease.filter((r) => r > s.t);
        changed = true;
      }

      if (changed) setView(snapshot(s));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [maxPsi, psiPerSecond, doorOpenAngle, doorDegreesPerSecond, steps]);

  // Valve.Interact
  function toggleValve() {
    sim.current.valveOpen = !sim.current.valveOpen;
    setToggles((n) => n + 1);
    checkCurrentStep(sim.current, steps); // ProcedureManager.HandleValve
    setView(snapshot(sim.current));
  }

  // Door.Interact: only flips the target state; FixedUpdate does the swinging.
  function toggleDoor() {
    sim.current.doorOpen = !sim.current.doorOpen;
    checkCurrentStep(sim.current, steps); // ProcedureManager.HandleDoor
    setView(snapshot(sim.current));
  }

  // Grabbable.PickUp, then everything subscribed to OnPickedUp reacts.
  function pickUp(id: FilterId) {
    const s = sim.current;
    if (s.filters[id] === "held") return;
    // FilterSocket.HandleRemoved needs no code here: the socket reads the part's place directly.
    const wasInSocket = s.filters[id] === "socket";
    s.filters[id] = "held";

    // MistakeTracker.CheckFilterRemoval listens to the OLD filter only.
    if (id === "old-filter" && s.psi > safePsi) {
      s.mistakes.push(`Removed ${id} while the system was at ${Math.round(s.psi)} PSI`);
      // SparkEffects.PlaySparks: take an effect from the pool, creating one only if none is free.
      if (s.sparkRelease.length >= s.poolCreated) s.poolCreated += 1;
      s.sparkRelease.push(s.t + SPARK_SECONDS);
      s.burst += 1;
    }
    if (wasInSocket) checkCurrentStep(s, steps); // FilterSocket.OnContentsChanged -> HandleSocket
    setView(snapshot(s));
  }

  // Grabbable.Drop, and (if it lands in the trigger) FilterSocket.OnTriggerEnter's guard clauses.
  function drop(id: FilterId, atSocket: boolean) {
    const s = sim.current;
    if (s.filters[id] !== "held") return;
    s.filters[id] = "floor";
    if (atSocket && socketPartId(s) === "" && id === acceptsPartId) {
      s.filters[id] = "socket"; // Insert -> LockInto(slot)
      checkCurrentStep(s, steps); // FilterSocket.OnContentsChanged -> HandleSocket
    }
    setView(snapshot(s));
  }

  function restart() {
    sim.current = startSim(maxPsi, steps);
    setToggles(0);
    setPressureEvents(0);
    setView(snapshot(sim.current));
  }

  const done = view.index >= steps.length;
  const current = steps[view.index];
  const lastMistake = view.mistakes[view.mistakes.length - 1];

  // Gauge.UpdateNeedle: Clamp01 then Lerp across the sweep, starting at the lower left.
  const t = Math.min(Math.max(view.psi / maxPsi, 0), 1);
  const start = -sweepDegrees / 2;
  const needleAngle = start + sweepDegrees * t;
  const ticks = Array.from({ length: 7 }, (_, i) => i / 6);
  const [arcX0, arcY0] = polar(100, 100, 74, start);
  const [arcX1, arcY1] = polar(100, 100, 74, start + sweepDegrees);

  // ProcedureUI.ShowSummary
  const total = view.times.reduce((a, b) => a + b, 0);
  const slowest = view.times.length ? Math.max(...view.times) : 0;
  const slowestStep = steps[view.times.indexOf(slowest)];

  const inSocket = socketPartId(view) as FilterId | "";
  const onFloor = FILTERS.filter((f) => view.filters[f.id] === "floor");

  const tileCls = "flex flex-col items-center border border-rule bg-paper p-3";
  const actionCls =
    "mt-2 inline-flex min-h-11 items-center rounded-xs border border-ink px-4 text-[0.9375rem] font-semibold transition-colors duration-150 group-hover:bg-ink group-hover:text-on-ink";
  const btnCls = "group flex flex-col items-center px-2 py-1";
  const smallBtn =
    "inline-flex min-h-11 items-center rounded-xs border border-ink px-3 text-sm font-semibold transition-colors duration-150 hover:bg-ink hover:text-on-ink";

  return (
    <div>
      {/* ProcedureUI: instruction, warning, and when finished the summary */}
      <div className="border border-ink bg-paper px-4 py-3">
        <p className="font-mono text-[0.8125rem] text-ink-2">
          {done ? "Finished" : `Step ${view.index + 1} of ${steps.length}`}
        </p>
        <p className="mt-0.5 font-medium" aria-live="polite">
          {done ? "Procedure complete!" : current.instruction}
        </p>
        {/* The live region is always there so a first warning is announced. */}
        <p className="text-[0.9375rem] font-semibold text-accent-ink" role="status">
          {lastMistake && (
            <span className="mt-2 block border-l-2 border-accent pl-2.5">
              WARNING: {lastMistake}
            </span>
          )}
        </p>
        {done && (
          <p className="mt-2 font-mono text-sm">
            Total time: {total.toFixed(1)}s
            <br />
            Mistakes: {view.mistakes.length}
            <br />
            Slowest step: {slowestStep?.instruction} ({slowest.toFixed(1)}s)
          </p>
        )}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Access panel (Door) */}
        <div className={tileCls}>
          <button type="button" onClick={toggleDoor} className={btnCls}>
            <svg viewBox="0 0 200 150" className="h-32 w-full max-w-48" aria-hidden>
              {/* wall, seen from above, with a gap for the panel */}
              <rect x="0" y="44" width="60" height="14" className="fill-ink-2" />
              <rect x="140" y="44" width="60" height="14" className="fill-ink-2" />
              <rect x="60" y="44" width="80" height="14" className="fill-rule-soft" />
              {/* the panel swings about its hinge at the edge of the opening */}
              <g transform={`rotate(${view.doorAngle} 60 51)`}>
                <rect
                  x="60"
                  y="45"
                  width="80"
                  height="12"
                  rx="1"
                  className="fill-sheet stroke-ink"
                  strokeWidth="1.5"
                />
              </g>
              <circle cx="60" cy="51" r="4" className="fill-accent" />
            </svg>
            <span className="mt-1 text-sm text-ink-2">
              Access panel · {view.doorOpen ? "open" : "closed"}
            </span>
            <span className={actionCls}>
              {view.doorOpen ? "Close Panel" : "Open Panel"}
            </span>
          </button>
        </div>

        {/* Supply valve */}
        <div className={tileCls}>
          <button type="button" onClick={toggleValve} className={btnCls}>
            <svg viewBox="0 0 200 140" className="h-32 w-full max-w-48" aria-hidden>
              <rect x="0" y="78" width="200" height="22" className="fill-rule-soft stroke-ink" />
              <rect x="0" y="78" width="200" height="5" className="fill-rule" />
              <rect
                x="82"
                y="64"
                width="36"
                height="50"
                rx="2"
                className="fill-sheet stroke-ink"
                strokeWidth="1.5"
              />
              <rect x="96" y="40" width="8" height="28" className="fill-ink-2" />
              <g
                className="transition-transform duration-[120ms] ease-out motion-reduce:transition-none"
                style={{
                  transform: `rotate(${view.valveOpen ? 0 : closedAngle}deg)`,
                  transformOrigin: "100px 40px",
                }}
              >
                <rect x="62" y="35" width="76" height="10" rx="1" className="fill-accent" />
              </g>
            </svg>
            <span className="mt-1 text-sm text-ink-2">
              Supply valve · {view.valveOpen ? "open" : "closed"}
            </span>
            <span className={actionCls}>
              {view.valveOpen ? "Close Valve" : "Open Valve"}
            </span>
          </button>
        </div>

        {/* Pressure gauge */}
        <div className={tileCls}>
          <svg
            viewBox="0 0 200 192"
            className="h-40 w-full max-w-48"
            role="img"
            aria-label={`Pressure gauge reading ${Math.round(view.psi)} PSI`}
          >
            <circle cx="100" cy="100" r="88" className="fill-ink" />
            <circle cx="100" cy="100" r="80" className="fill-sheet" />
            <path
              d={`M ${arcX0} ${arcY0} A 74 74 0 1 1 ${arcX1} ${arcY1}`}
              fill="none"
              className="stroke-rule"
              strokeWidth="3"
            />
            {ticks.map((f, i) => {
              const a = start + sweepDegrees * f;
              const [x1, y1] = polar(100, 100, 74, a);
              const [x2, y2] = polar(100, 100, 64, a);
              const [lx, ly] = polar(100, 100, 52, a);
              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-ink" strokeWidth="2" />
                  {i % 2 === 0 && (
                    <text
                      x={lx}
                      y={ly}
                      fontSize="9"
                      className="fill-ink-2"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {Math.round(maxPsi * f)}
                    </text>
                  )}
                </g>
              );
            })}
            <text x="100" y="128" fontSize="9" className="fill-ink-2" textAnchor="middle">
              PSI
            </text>
            <g transform={`rotate(${needleAngle} 100 100)`}>
              <line
                x1="100"
                y1="106"
                x2="100"
                y2="36"
                className="stroke-accent"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
            <circle cx="100" cy="100" r="6" className="fill-accent" />
          </svg>
          <span className="font-mono text-sm">
            {Math.round(view.psi).toLocaleString()} PSI
          </span>
        </div>

        {/* Filter socket and the two grabbable filters */}
        <div className={tileCls}>
          <svg viewBox="0 0 200 150" className="h-32 w-full max-w-48" aria-hidden>
            <text x="100" y="12" fontSize="8" className="fill-ink-2" textAnchor="middle">
              filter socket
            </text>
            <rect
              x="66"
              y="18"
              width="68"
              height="68"
              rx="2"
              className="fill-sheet stroke-ink-2"
              strokeWidth="2"
              strokeDasharray={inSocket ? undefined : "4 3"}
            />
            {inSocket && <FilterGlyph cx={100} cy={52} id={inSocket} />}
            <line x1="10" y1="134" x2="190" y2="134" className="stroke-ink-2" strokeWidth="2" />
            {onFloor.map((f, i) => (
              <FilterGlyph
                key={f.id}
                cx={onFloor.length === 1 ? 100 : 60 + i * 80}
                cy={108}
                id={f.id}
              />
            ))}
            {/* a burst of sparks at the socket; the key restarts it on every mistake */}
            {view.burst > 0 && (
              <g key={view.burst}>
                {Array.from({ length: 8 }, (_, i) => {
                  const a = (i / 8) * 2 * Math.PI;
                  return (
                    <line
                      key={i}
                      x1="100"
                      y1="52"
                      x2={100 + Math.cos(a) * 9}
                      y2={52 + Math.sin(a) * 9}
                      className="stroke-accent"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <animateTransform
                        attributeName="transform"
                        type="translate"
                        from="0 0"
                        to={`${Math.cos(a) * 34} ${Math.sin(a) * 34}`}
                        dur="0.9s"
                        fill="freeze"
                      />
                      <animate attributeName="opacity" from="1" to="0" dur="0.9s" fill="freeze" />
                    </line>
                  );
                })}
              </g>
            )}
          </svg>

          <ul className="mt-1 w-full space-y-2 text-sm">
            {FILTERS.map((f) => {
              const place = view.filters[f.id];
              return (
                <li key={f.id} className="flex flex-wrap items-center justify-between gap-2">
                  <span className="min-w-0">
                    {f.label}
                    <span className="text-ink-2">
                      {" "}
                      · {place === "socket" ? "in socket" : place === "held" ? "in hand" : "on floor"}
                    </span>
                  </span>
                  <span className="flex shrink-0 gap-1.5">
                    {place !== "held" ? (
                      <button type="button" className={smallBtn} onClick={() => pickUp(f.id)}>
                        Pick Up
                      </button>
                    ) : (
                      <>
                        <button type="button" className={smallBtn} onClick={() => drop(f.id, false)}>
                          Drop
                        </button>
                        <button type="button" className={smallBtn} onClick={() => drop(f.id, true)}>
                          Drop at socket
                        </button>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 w-full text-[0.8125rem] text-ink-2">
            The socket only accepts the {acceptsPartId}, and only when it&apos;s empty.
          </p>
        </div>
      </div>

      {/* ProcedureUI checklist */}
      <pre className="mt-3 border border-rule bg-paper px-4 py-3 font-mono text-[0.8125rem] leading-relaxed break-words whitespace-pre-wrap">
        {steps
          .map((s, i) => `${i < view.index ? "[x]" : "[ ]"} ${s.instruction}`)
          .join("\n")}
      </pre>

      <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
        <dl className="min-w-0 flex-1 space-y-1 font-mono text-[0.8125rem] [overflow-wrap:anywhere]">
          <div className="flex flex-wrap justify-between gap-x-4">
            <dt className="text-ink-2">Valve.OnToggled</dt>
            <dd>{toggles}× fired</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-4">
            <dt className="text-ink-2">PressureSystem.OnPressureChanged</dt>
            <dd>{pressureEvents}× fired</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-4">
            <dt className="text-ink-2">ProcedureManager.OnStepStarted</dt>
            <dd>{view.stepsStarted}× fired</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-4">
            <dt className="text-ink-2">ProcedureManager.CheckCurrentStep</dt>
            <dd>{view.checks}× run</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-4">
            <dt className="text-ink-2">MistakeTracker.OnMistake</dt>
            <dd>{view.mistakes.length}× fired</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-4">
            <dt className="text-ink-2">SparkEffects pool</dt>
            <dd>
              {view.poolCreated} created · {view.sparkRelease.length} playing
            </dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={restart}
          className="inline-flex min-h-11 items-center rounded-xs border border-ink px-4 text-[0.9375rem] font-semibold transition-colors duration-150 hover:bg-ink hover:text-on-ink"
        >
          Restart procedure
        </button>
      </div>
    </div>
  );
}
