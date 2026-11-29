import { SectionHeading } from "@/components/SectionHeading";
import { milestoneLabels, pumpTrainer as t } from "@/content/pumpTrainer";
import { SimulationTabs } from "./SimulationTabs";

const section = "mt-[clamp(3rem,6vw,6rem)]";
const disclosure =
  "border border-rule bg-sheet text-base transition-colors duration-150 hover:border-ink";
const summary = "min-h-11 cursor-pointer px-4 py-2.5 font-semibold marker:text-ink-2";

// Extra sections for the Pump Station Maintenance Trainer's project page: the interactive
// simulation, how it was built, the bug log, and what's next. Reads from src/content/pumpTrainer.ts.
export function PumpTrainerDetails() {
  const groups = [5, 4, 3, 2, 1] as const;

  return (
    <>
      <section aria-labelledby="pt-sim" className={section}>
        <SectionHeading marker="1" id="pt-sim" title="Try the simulation" />
        <p className="mb-6 max-w-[65ch] text-ink-2">
          Work through the six-step procedure, or break it on purpose by pulling the
          old filter while the gauge is still high.
        </p>
        <SimulationTabs
          menu={t.menu}
          steps={t.transcript}
          recreation={t.recreation}
        />
      </section>

      <div className={`${section} grid gap-x-14 gap-y-[clamp(3rem,6vw,6rem)] lg:grid-cols-2`}>
        <section aria-labelledby="pt-built">
          <SectionHeading marker="2" id="pt-built" title="How it was built" />
          <ol className="border-t border-ink text-base">
            {t.process.map((p, i) => (
              <li key={p.title} className="flex gap-3.5 border-b border-rule-soft py-4">
                <span
                  aria-hidden="true"
                  className="mt-px inline-grid size-6 shrink-0 place-items-center rounded-full border border-ink font-mono text-xs leading-none font-medium"
                >
                  {i + 1}
                </span>
                <p className="min-w-0">
                  <span className="font-semibold">{p.title}.</span> {p.detail}
                </p>
              </li>
            ))}
          </ol>

          <ol className="mt-6 space-y-2 text-base">
            {t.milestones.map((m, i) => (
              <li key={m} className="flex gap-2.5">
                <svg
                  viewBox="0 0 12 10"
                  className="mt-[0.5em] h-2.5 w-3 shrink-0 text-accent-ink"
                  aria-hidden="true"
                >
                  <path d="M1 5l3.5 3.5L11 1" fill="none" stroke="currentColor" strokeWidth="1.75" />
                </svg>
                <span className="sr-only">Done: </span>
                <span>
                  <span className="font-mono text-[0.8125rem] text-ink-2">{i} · </span>
                  {m}
                </span>
              </li>
            ))}
          </ol>

          <details className={`mt-6 ${disclosure}`}>
            <summary className={summary}>Architecture, piece by piece</summary>
            <div className="border-t border-rule px-4 pb-4">
              {groups.map((ms) => (
                <div key={ms} className="mt-4">
                  <p className="font-mono text-[0.8125rem] text-ink-2">
                    {milestoneLabels[ms]}
                  </p>
                  <ul className="mt-2 space-y-2.5">
                    {t.builtSoFar
                      .filter((b) => b.milestone === ms)
                      .map((b) => (
                        <li key={b.concept}>
                          <span className="font-semibold">{b.concept}.</span> {b.detail}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </section>

        <div className="space-y-[clamp(3rem,6vw,6rem)]">
          <section aria-labelledby="pt-bugs">
            <SectionHeading marker="3" id="pt-bugs" title="Bugs found and fixed" />
            <p className="max-w-[65ch] text-ink-2">
              Real bugs from the build, written up in the repo&apos;s bug log with the
              symptom, how each was tracked down, the cause, the fix, and the lesson.
            </p>
            <div className="mt-5 space-y-2.5">
              {t.bugsFixed.map((b) => (
                <details key={b.title} className={disclosure}>
                  <summary className={summary}>{b.title}</summary>
                  <div className="space-y-2 px-4 pb-4">
                    <p>{b.detail}</p>
                    {b.lesson && (
                      <p className="text-ink-2">
                        <span className="font-semibold text-ink">Lesson:</span> {b.lesson}
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="pt-next">
            <SectionHeading marker="4" id="pt-next" title="What's next" />
            <ul className="list-[square] space-y-2 pl-5 text-base marker:text-ink-2">
              {t.nextIdeas.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
