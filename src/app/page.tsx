import Link from "next/link";
import { profile } from "@/content/profile";
import { getFeaturedProjects, projects } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { HeroChat } from "@/components/home/HeroChat";

const button =
  "inline-flex min-h-11 items-center gap-2.5 rounded-xs border border-ink px-4.5 text-base leading-none font-semibold whitespace-nowrap transition-colors duration-150";
const cell = "bg-sheet px-4 pt-3 pb-3.5";
const term = "mb-1 font-mono text-[0.8125rem] text-ink-2";

const arrow = (
  <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0" aria-hidden="true">
    <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function Home() {
  const featured = getFeaturedProjects();
  const [firstName, ...lastNames] = profile.name.split(" ");
  // First sentence only. The period in "Next.js" is not followed by a space.
  const lead = profile.summary.match(/^.*?\.(?=\s|$)/)?.[0] ?? profile.summary;
  // "…to start his career — open to front-end, …" -> "front-end, …"
  const openTo = profile.jobSearchNote.replace(/^.*?open to /i, "");
  const { degree, school, start, end } = profile.education;

  return (
    <>
      <section className="graph-paper">
        {/* Phones: name, guide, lead and buttons, facts. From 1080px: name, lead and
            buttons on the left, the guide on the right, and the facts as a full-width
            row under both. The left column is never narrower than the button row. */}
        <div className="site-container grid grid-cols-1 gap-8 pt-[clamp(2rem,5vw,4.5rem)] pb-[clamp(3rem,6vw,6rem)] min-[1080px]:grid-cols-[minmax(min-content,5fr)_minmax(0,7fr)] min-[1080px]:grid-rows-[auto_1fr_auto] min-[1080px]:gap-x-[clamp(2.5rem,4vw,4.5rem)]">
          <div className="grid max-w-full gap-3.5 justify-self-start">
            <h1 className="font-display text-[clamp(4rem,1.6rem+6.4vw,7.5rem)] leading-[0.86] font-semibold tracking-[-0.005em] uppercase">
              {firstName} <br />
              {lastNames.join(" ")}
            </h1>
            {/* The headline drawn as the name's dimension line. */}
            <p className="grid grid-cols-[1px_minmax(0.75rem,1fr)_auto_minmax(0.75rem,1fr)_1px] items-center">
              <span aria-hidden="true" className="h-4.5 bg-ink-2" />
              <span
                aria-hidden="true"
                className="relative h-px bg-ink-2 before:absolute before:-top-1 before:left-0 before:border-y-[4.5px] before:border-r-[10px] before:border-y-transparent before:border-r-ink-2"
              />
              <span className="px-3 text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] font-medium whitespace-nowrap">
                {profile.headline}
              </span>
              <span
                aria-hidden="true"
                className="relative h-px bg-ink-2 after:absolute after:-top-1 after:right-0 after:border-y-[4.5px] after:border-l-[10px] after:border-y-transparent after:border-l-ink-2"
              />
              <span aria-hidden="true" className="h-4.5 bg-ink-2" />
            </p>
          </div>

          <div className="self-start min-[1080px]:col-start-2 min-[1080px]:row-span-2 min-[1080px]:row-start-1">
            <HeroChat />
          </div>

          <div className="flex flex-col gap-7 min-[1080px]:col-start-1 min-[1080px]:row-start-2">
            <p className="max-w-[38rem] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55]">
              {lead}
            </p>

            <div className="flex flex-wrap gap-3 min-[1080px]:flex-nowrap">
              <Link
                href="/projects"
                className={`${button} bg-ink text-on-ink hover:border-accent-ink hover:bg-accent-ink`}
              >
                Browse all projects
                {arrow}
              </Link>
              <Link href="/about" className={`${button} hover:bg-ink hover:text-on-ink`}>
                About {firstName}
              </Link>
              {profile.links.resume && (
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className={`${button} hover:bg-ink hover:text-on-ink`}
                >
                  Resume (PDF)
                  <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                    <path d="M4 1h7v7M11 1 1 11" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-px border border-ink bg-rule text-base leading-[1.4] text-pretty min-[520px]:grid-cols-2 min-[1080px]:col-span-full min-[1080px]:grid-cols-3">
            <div className={`${cell} min-[520px]:col-span-2 min-[1080px]:col-span-1`}>
              <dt className={term}>Status</dt>
              <dd className="flex items-start gap-2.5 font-semibold">
                <span
                  aria-hidden="true"
                  className="mt-[0.4em] inline-block size-[9px] shrink-0 bg-accent outline outline-offset-2 outline-accent"
                />
                {profile.availability}
              </dd>
            </div>
            <div className={`${cell} min-[520px]:col-span-2 min-[1080px]:col-span-1`}>
              <dt className={term}>Open to</dt>
              <dd>{openTo.charAt(0).toUpperCase() + openTo.slice(1)}</dd>
            </div>
            <div className={cell}>
              <dt className={term}>Based</dt>
              <dd>
                {profile.location} · {profile.locationNote}
              </dd>
            </div>
            <div className={cell}>
              <dt className={term}>Education</dt>
              <dd>{degree}</dd>
              <dd className="text-ink-2">
                {school.split(",")[0]} · {start} – {end}
              </dd>
            </div>
            <div className={cell}>
              <dt className={term}>Work auth</dt>
              <dd>{profile.workAuthorization}</dd>
            </div>
            <div className={cell}>
              <dt className={term}>Languages</dt>
              <dd>{profile.languages}</dd>
            </div>
          </dl>
        </div>
      </section>

      {featured.length > 0 && (
        <section
          aria-labelledby="featured-title"
          className="site-container pt-[clamp(3rem,6vw,6rem)]"
        >
          <SectionHeading marker="1" id="featured-title" title="Featured work">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 font-semibold whitespace-nowrap decoration-accent decoration-2 underline-offset-[6px] hover:underline"
            >
              All {projects.length} projects
              {arrow}
            </Link>
          </SectionHeading>
          <ol className="grid gap-7">
            {featured.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
