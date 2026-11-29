import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  projectNumber,
  projectStatus,
  projects,
} from "@/content/projects";
import { OutLink, Showcases } from "@/components/ProjectCard";
import { ProjectDrawing, hasDrawing } from "@/components/ProjectDrawing";
import { SectionHeading } from "@/components/SectionHeading";
import { PumpTrainerDetails } from "@/components/pump/PumpTrainerDetails";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const field =
  "grid grid-cols-[5.25rem_minmax(0,1fr)] items-baseline gap-3 border-t border-rule-soft px-4 first:border-t-0";
const actionLink =
  "inline-flex min-h-11 items-center gap-2 font-semibold decoration-accent decoration-2 underline-offset-[6px] hover:underline";

const arrow = (
  <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0" aria-hidden="true">
    <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
const newTab = <span className="sr-only"> (opens in a new tab)</span>;

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const { demo, repo } = project.links;
  const isPump = project.slug === "pump-station-trainer";
  const status = projectStatus(project);
  const drawing = hasDrawing(project.slug);

  return (
    <article className="site-container pt-[clamp(1rem,3vw,2rem)]">
      <Link href="/projects" className={actionLink}>
        <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0 rotate-180" aria-hidden="true">
          <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        All projects
      </Link>

      <header className="mt-4 grid gap-x-14 gap-y-8 border-b border-ink pb-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <p className="font-display text-2xl leading-none font-semibold text-ink-2">
            No. {projectNumber(project.slug)}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,1.5rem+3.2vw,4.5rem)] leading-[0.95] font-semibold text-balance">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[40rem] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55]">
            {project.tagline}
          </p>
        </div>

        <dl className="self-start border border-ink bg-sheet text-base leading-[1.45]">
          <div className={`${field} py-3`}>
            <dt className="label-caps">Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div className={`${field} py-3`}>
            <dt className="label-caps">Built</dt>
            <dd>{project.year}</dd>
          </div>
          <div className={`${field} py-3`}>
            <dt className="label-caps">Stack</dt>
            <dd className="tech-line text-sm leading-relaxed">
              {project.tech.join(" / ")}
            </dd>
          </div>
          {status && (
            <div className={`${field} py-3`}>
              <dt className="label-caps">Status</dt>
              <dd>{status}</dd>
            </div>
          )}
          {(demo || repo || isPump) && (
            <div className={`${field} py-1`}>
              <dt className="label-caps">Links</dt>
              <dd className="flex flex-wrap gap-x-6">
                {isPump && (
                  <a href="#pt-sim" className={actionLink}>
                    Try the simulation {arrow}
                  </a>
                )}
                {demo && <OutLink href={demo}>Live demo</OutLink>}
                {repo && <OutLink href={repo}>Source code</OutLink>}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <p className="max-w-[65ch]">{project.description}</p>
          {drawing && (
            <div className="mt-10 max-w-[28rem] border border-rule bg-sheet p-5">
              <ProjectDrawing slug={project.slug} caption figure={1} />
              {/* The legend for the drawing's numbered callouts. */}
              <Showcases
                project={project}
                className="mt-4 border-t border-rule-soft pt-4"
              />
            </div>
          )}
        </div>

        {project.highlights.length > 0 && (
          <section aria-labelledby="highlights-title">
            <h2
              id="highlights-title"
              className="font-display text-[1.75rem] leading-none font-semibold"
            >
              Highlights
            </h2>
            <ul className="mt-4 border-t border-ink">
              {project.highlights.map((h, i) => (
                <li key={i} className="border-b border-rule-soft py-3.5 text-base">
                  {h}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {isPump && <PumpTrainerDetails />}

      {project.images && project.images.length > 0 && (
        <section aria-labelledby="screenshots-title" className="mt-[clamp(3rem,6vw,6rem)]">
          {/* The pump page's own sections take markers 1 to 4. */}
          <SectionHeading marker={isPump ? "5" : "1"} id="screenshots-title" title="Screenshots" />
          <div className="gap-6 sm:columns-2 xl:columns-3">
            {project.images.map((img, i) => (
              <figure
                key={img.src}
                className={`mb-6 break-inside-avoid ${
                  img.wide
                    ? "[column-span:all]"
                    : img.height > img.width * 1.5
                      ? "mx-auto w-3/5"
                      : ""
                }`}
              >
                <a
                  href={img.src}
                  target="_blank"
                  rel="noreferrer"
                  className={`block border border-rule bg-sheet transition-colors duration-150 hover:border-ink ${
                    img.wide ? "overflow-x-auto sm:overflow-hidden" : "overflow-hidden"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes={img.wide ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"}
                    className={`h-auto w-full ${img.wide ? "min-w-[640px] sm:min-w-0" : ""}`}
                  />
                  {newTab}
                </a>
                <figcaption className="mt-2.5 text-[0.9375rem] leading-snug text-ink-2">
                  {/* The drawing above is Fig. 1 when there is one. */}
                  <span className="label-caps">Fig. {i + (drawing ? 2 : 1)}</span>
                  {img.caption && ` — ${img.caption}`}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
