import Link from "next/link";
import { ProjectDrawing, hasDrawing } from "@/components/ProjectDrawing";
import {
  getProjectBySlug,
  projectNumber,
  type Project,
} from "@/content/projects";
import type { Message } from "./useGuideChat";

// Container queries, not viewport ones: the same thread fills the wide home
// panel and the narrow docked panel on inner pages.
const row = "grid grid-cols-[3.75rem_minmax(0,1fr)] @lg:grid-cols-[4.75rem_minmax(0,1fr)]";
const gutter = "flex flex-col gap-0.5 border-r border-rule py-4.5 pr-2 pl-3 @lg:pl-5";
const letter = "font-display text-[1.6rem] leading-none font-semibold";
const body = "min-w-0 py-4.5 pr-4 pl-3 @lg:pr-7 @lg:pl-5.5";

// Lines up the top of message `index` with the top of the scroll box, so a
// long answer is read from its first line. Setting scrollTop (rather than
// scrollIntoView) keeps the page itself from moving.
export function scrollToMessage(box: HTMLElement | null, index: number) {
  const row = box?.querySelector('[role="log"]')?.children[index];
  if (box && row) {
    box.scrollTop += row.getBoundingClientRect().top - box.getBoundingClientRect().top;
  }
}

export function ChatThread({
  messages,
  loading,
  error,
}: {
  messages: Message[];
  loading: boolean;
  error: string | null;
}) {
  return (
    <>
      <div
        role="log"
        aria-live="polite"
        aria-label="Conversation with the guide"
        className="@container"
      >
        {messages.map((m, i) => {
          const isUser = m.role === "user";
          const recommended = (m.projectSlugs ?? [])
            .map((slug) => getProjectBySlug(slug))
            .filter((p): p is Project => !!p);

          return (
            <div
              key={i}
              className={`${row} ${
                i === 0
                  ? ""
                  : isUser
                    ? "border-t border-rule"
                    : "border-t border-dashed border-rule"
              }`}
            >
              <div className={gutter}>
                <span
                  aria-hidden="true"
                  className={`${letter} ${isUser ? "" : "text-accent-ink"}`}
                >
                  {isUser ? "Q" : "A"}
                </span>
                <span aria-hidden="true" className="font-mono text-[0.8125rem] text-ink-2">
                  {isUser ? "You" : "Guide"}
                </span>
                <span className="sr-only">
                  {isUser ? "You asked:" : "The guide answered:"}
                </span>
              </div>

              <div className={body}>
                <p
                  className={
                    isUser ? "text-lg leading-[1.4] font-medium @lg:text-xl" : ""
                  }
                >
                  {m.content}
                </p>

                {recommended.length > 0 && (
                  // The orange connector: each card draws its own stretch of the rule
                  // (::after) and its tick (::before); the last stretch stops at its tick.
                  <ul
                    aria-label="Recommended projects"
                    className="relative mt-4.5 grid grid-cols-1 gap-4 pl-4 before:absolute before:-top-[3.5px] before:-left-[2.75px] before:size-[7px] before:bg-accent @lg:ml-1.5 @lg:pl-6"
                  >
                    {recommended.map((project) => {
                      const drawing = hasDrawing(project.slug);
                      return (
                        <li
                          key={project.slug}
                          className="relative before:absolute before:top-[1.4rem] before:-left-4 before:h-[1.5px] before:w-4 before:bg-accent after:absolute after:top-0 after:-left-4 after:h-[calc(100%+1rem)] after:w-[1.5px] after:bg-accent last:after:h-[calc(1.4rem+1.5px)] @lg:before:-left-6 @lg:before:w-6 @lg:after:-left-6"
                        >
                          <article
                            className={`grid grid-cols-1 border border-ink bg-paper ${
                              drawing ? "@lg:grid-cols-[7.5rem_minmax(0,1fr)]" : ""
                            }`}
                          >
                            {drawing && (
                              <div className="hidden place-items-center border-r border-rule p-3 @lg:grid">
                                {/* Line work only: callouts and labels shrink to specks at this size. */}
                                <ProjectDrawing
                                  slug={project.slug}
                                  className="h-auto w-full [&_.callout]:hidden [&_text]:hidden"
                                />
                              </div>
                            )}
                            <div className="min-w-0 px-3.5 pt-3 pb-1 @lg:px-4">
                              <p className="font-mono text-[0.8125rem] text-ink-2">
                                No. {projectNumber(project.slug)} · {project.year}
                              </p>
                              <h3 className="mt-1 font-display text-[1.6rem] leading-[1.05] font-semibold">
                                {project.title}
                              </h3>
                              <p className="mt-1 text-[0.9375rem] leading-[1.45] text-ink-2">
                                {project.tagline}
                              </p>
                              <p className="tech-line mt-2 text-[0.8125rem] text-ink-2">
                                {project.tech.join(" / ")}
                              </p>
                              <Link
                                href={`/projects/${project.slug}`}
                                className="mt-1 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold decoration-accent decoration-2 underline-offset-[5px] hover:underline"
                              >
                                View project
                                <span className="sr-only">: {project.title}</span>
                                <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0" aria-hidden="true">
                                  <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                </svg>
                              </Link>
                            </div>
                          </article>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className={`${row} border-t border-dashed border-rule`}>
            <div className={gutter}>
              <span aria-hidden="true" className={`${letter} text-accent-ink`}>
                A
              </span>
            </div>
            <p className={`${body} text-ink-2`}>The guide is writing…</p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="flex items-start gap-2.5 border-t border-ink px-4 py-3.5">
          <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-accent-ink" aria-hidden="true">
            <path
              d="M8 1.5 15 14.5H1ZM8 6v4M8 11.5V13"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          {error}
        </p>
      )}
    </>
  );
}
