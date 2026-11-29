"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  projectCategories,
  projectNumber,
  type Project,
  type ProjectCategory,
} from "@/content/projects";

// Shared by the header row and every register row from 960px up.
const columns =
  "min-[960px]:grid-cols-[56px_minmax(0,2.3fr)_104px_minmax(0,1.3fr)_minmax(0,1.4fr)_28px] min-[960px]:gap-5";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory | null>(null);

  const countFor = (c: ProjectCategory) =>
    projects.filter((p) => p.categories.includes(c)).length;
  const matches = active
    ? projects.filter((p) => p.categories.includes(active)).length
    : projects.length;

  return (
    <>
      <p className="font-semibold">Highlight by experience</p>
      <div
        role="group"
        aria-label="Highlight projects by experience"
        className="mt-3 flex flex-wrap gap-2"
      >
        <FilterKey
          selected={active === null}
          onClick={() => setActive(null)}
          count={projects.length}
        >
          All
        </FilterKey>
        {projectCategories.map((c) => (
          <FilterKey
            key={c}
            selected={active === c}
            onClick={() => setActive(active === c ? null : c)}
            count={countFor(c)}
          >
            {c}
          </FilterKey>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-[1.6em] text-base text-ink-2">
        {active
          ? `${matches} ${matches === 1 ? "project highlights" : "projects highlight"} ${active} experience.`
          : "Pick an area to see which projects show it."}
      </p>

      <div
        aria-hidden="true"
        className={`mt-5 hidden pt-2.5 pb-2 font-mono text-[0.8125rem] text-ink-2 min-[960px]:grid ${columns}`}
      >
        <span className="pl-2.5">No.</span>
        <span>Project</span>
        <span>Built</span>
        <span>Shows</span>
        <span>Stack</span>
      </div>
      <ol className="mt-5 border-t border-ink min-[960px]:mt-0">
        {projects.map((project) => {
          const number = projectNumber(project.slug);
          const isMatch = !!active && project.categories.includes(active);
          // The title link stretches over the whole row (its ::after), and
          // the row takes over the link's focus ring. Hiding the link's own
          // ring needs :has too, so old browsers keep it.
          return (
            <li
              key={project.slug}
              className={`relative grid grid-cols-[44px_minmax(0,1fr)_20px] items-start gap-x-3 gap-y-1 border-b border-rule py-3.5 pr-1 transition-colors duration-150 hover:bg-sheet has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-focus [&:has(a:focus-visible)_a]:outline-none min-[960px]:py-4 min-[960px]:pr-0 ${columns} ${
                active && !isMatch ? "text-ink-2" : ""
              }`}
            >
              {isMatch && (
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-accent" />
              )}
              <p aria-hidden="true" className="pt-1 pl-2.5 font-mono text-sm leading-tight text-ink-2">
                <span className="block min-[960px]:hidden">No.</span>
                {number}
              </p>
              <div className="min-w-0">
                <h2 className="font-display text-[1.45rem] leading-[1.1] font-semibold">
                  <span className="sr-only">Number {number}: </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="decoration-accent decoration-2 underline-offset-[5px] after:absolute after:inset-0 hover:underline"
                  >
                    {project.title}
                  </Link>
                  {isMatch && <span className="sr-only">, matches {active}</span>}
                </h2>
                <p className="mt-1 text-[0.9375rem] leading-[1.45] text-ink-2">
                  {project.tagline}
                </p>
                {isMatch && (
                  <p
                    aria-hidden="true"
                    className="mt-1.5 flex items-center gap-1.5 font-mono text-[0.8125rem] text-accent-ink min-[960px]:mt-2"
                  >
                    <span className="size-2 shrink-0 bg-accent" />
                    Match
                  </p>
                )}
              </div>
              <p className="col-start-2 mt-1.5 font-mono text-[0.8125rem] leading-[1.45] min-[960px]:col-auto min-[960px]:mt-0 min-[960px]:pt-1">
                <span className="text-ink-2 min-[960px]:sr-only">Built </span>
                {project.year}
              </p>
              <p className="col-start-2 text-[0.9375rem] leading-[1.45] min-[960px]:col-auto min-[960px]:pt-1">
                <span className="sr-only">Shows: </span>
                {project.showcases?.join(" · ")}
              </p>
              <p className="tech-line col-start-2 text-[0.8125rem] leading-[1.45] text-ink-2 min-[960px]:col-auto min-[960px]:pt-1">
                <span className="sr-only">Stack: </span>
                {project.tech.join(" / ")}
              </p>
              <svg
                viewBox="0 0 16 10"
                aria-hidden="true"
                className="col-start-3 row-start-1 mt-2 h-2.5 w-4 text-ink-2 min-[960px]:col-auto min-[960px]:row-auto"
              >
                <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function FilterKey({
  selected,
  onClick,
  count,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  count: number;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-xs border px-3.5 text-[0.9375rem] leading-tight font-medium transition-colors duration-150 ${
        selected
          ? "border-ink bg-ink text-on-ink"
          : "border-ink-2 bg-sheet hover:border-ink"
      }`}
    >
      {selected && <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />}
      {children}
      <span
        className={`border-l pl-2.5 font-mono text-[0.8125rem] ${
          selected ? "border-on-ink/40 text-on-ink" : "border-rule text-ink-2"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
