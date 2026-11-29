import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectDrawing, hasDrawing } from "@/components/ProjectDrawing";
import { projectNumber, projectStatus, type Project } from "@/content/projects";

const textLink =
  "inline-flex min-h-11 items-center gap-2 font-semibold decoration-accent decoration-2 underline-offset-[6px] hover:underline";
const specRow =
  "grid grid-cols-[84px_minmax(0,1fr)] gap-3 border-t border-rule-soft py-2.5 first:border-ink";
const specValue = "min-w-0 text-base leading-[1.45] [overflow-wrap:anywhere]";

// The featured spec sheet. Callers wrap it in an <li> when listing.
export function ProjectCard({ project }: { project: Project }) {
  const number = projectNumber(project.slug);
  const status = projectStatus(project);
  const { demo, repo } = project.links;

  // The title link's focus ring moves to the whole sheet. Hiding it needs
  // :has too, so browsers without :has keep the ring on the link.
  return (
    <article
      className={`grid grid-cols-1 border border-rule bg-sheet transition-colors duration-150 hover:border-ink focus-within:border-ink has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-3 has-[h3_a:focus-visible]:outline-focus [&:has(h3_a:focus-visible)_h3_a]:outline-none min-[760px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] ${
        hasDrawing(project.slug)
          ? "min-[1180px]:grid-cols-[92px_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.85fr)]"
          : "min-[1180px]:grid-cols-[92px_minmax(0,1.15fr)_minmax(0,1fr)]"
      }`}
    >
      <div
        aria-hidden="true"
        className="flex items-baseline gap-2.5 px-5 pt-3.5 text-ink-2 min-[760px]:col-span-full min-[1180px]:col-auto min-[1180px]:flex-col min-[1180px]:items-start min-[1180px]:gap-1.5 min-[1180px]:border-r min-[1180px]:border-rule min-[1180px]:py-6 min-[1180px]:pr-0 min-[1180px]:pl-5.5"
      >
        <span className="font-mono text-[0.8125rem]">No.</span>
        <span className="font-display text-2xl leading-none font-semibold min-[1180px]:text-5xl">
          {number}
        </span>
      </div>

      <div className="min-w-0 px-5 pt-2.5 pb-5 min-[1180px]:px-7 min-[1180px]:pt-6 min-[1180px]:pb-6.5">
        <h3 className="font-display text-[clamp(1.75rem,1.35rem+1vw,2.25rem)] leading-none font-semibold text-balance">
          <span className="sr-only">Number {number}: </span>
          <Link
            href={`/projects/${project.slug}`}
            className="decoration-accent decoration-2 underline-offset-[6px] hover:underline"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 max-w-[34rem]">{project.tagline}</p>
        <Showcases project={project} className="mt-4.5" />
        <div className="mt-3 flex flex-wrap gap-x-5">
          <Link href={`/projects/${project.slug}`} className={textLink}>
            View project
            <span className="sr-only">: {project.title}</span>
            <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0" aria-hidden="true">
              <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Link>
          {demo && (
            <OutLink href={demo} title={project.title}>
              Live demo
            </OutLink>
          )}
          {repo && (
            <OutLink href={repo} title={project.title}>
              Source code
            </OutLink>
          )}
        </div>
      </div>

      <dl className="grid content-start px-5 pb-5 min-[760px]:pt-2.5 min-[1180px]:py-6 min-[1180px]:pr-6 min-[1180px]:pl-0">
        <div className={specRow}>
          <dt className="label-caps pt-[3px]">Role</dt>
          <dd className={specValue}>{project.role}</dd>
        </div>
        <div className={specRow}>
          <dt className="label-caps pt-[3px]">Stack</dt>
          <dd className="tech-line min-w-0 text-sm leading-[1.6]">
            {project.tech.join(" / ")}
          </dd>
        </div>
        <div className={specRow}>
          <dt className="label-caps pt-[3px]">Built</dt>
          <dd className={specValue}>{project.year}</dd>
        </div>
        {status && (
          <div className={specRow}>
            <dt className="label-caps pt-[3px]">Status</dt>
            <dd className={specValue}>{status}</dd>
          </div>
        )}
      </dl>

      <ProjectDrawing
        slug={project.slug}
        caption
        className="border-t border-rule px-5 py-4.5 text-center min-[760px]:col-span-full min-[760px]:grid min-[760px]:grid-cols-[minmax(0,320px)_minmax(0,1fr)] min-[760px]:items-end min-[760px]:gap-6 min-[760px]:text-left min-[1180px]:col-auto min-[1180px]:flex min-[1180px]:flex-col min-[1180px]:justify-center min-[1180px]:gap-0 min-[1180px]:border-t-0 min-[1180px]:border-l min-[1180px]:px-5.5 min-[1180px]:py-5 min-[1180px]:text-center"
      />
    </article>
  );
}

// The numbered showcases. The numbers match the callouts on the project's
// drawing, so the detail page reuses this list as the drawing's legend.
export function Showcases({ project, className }: { project: Project; className?: string }) {
  if (!project.showcases?.length) return null;
  return (
    <ul aria-label="What this project shows" className={`grid gap-2 ${className ?? ""}`}>
      {project.showcases.map((s, i) => (
        <li key={s} className="flex items-center gap-2.5 text-base font-medium">
          <span
            aria-hidden="true"
            className="inline-grid size-6 shrink-0 place-items-center rounded-full border border-ink font-mono text-xs font-medium leading-none"
          >
            {i + 1}
          </span>
          {s}
        </li>
      ))}
    </ul>
  );
}

// A demo on this site (a path like /demos/…) is a static file, so it gets a
// plain same-tab link; anything else opens in a new tab. `title` names the
// project for screen readers when the link sits in a list of projects.
export function OutLink({
  href,
  title,
  children,
}: {
  href: string;
  title?: string;
  children: ReactNode;
}) {
  const name = title && <span className="sr-only">: {title}</span>;
  if (href.startsWith("/")) {
    return (
      <a href={href} className={textLink}>
        {children}
        {name}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={textLink}>
      {children}
      {name}
      <svg viewBox="0 0 12 12" className="size-3 shrink-0" aria-hidden="true">
        <path d="M4 1h7v7M11 1 1 11" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
