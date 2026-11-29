import { profile, skillGroups, howIWork, experience } from "@/content/profile";
import { SectionHeading } from "@/components/SectionHeading";

const section = "mt-[clamp(3rem,6vw,6rem)]";
// Register row: dates | title | details. The details drop under the title below 1080px.
const row =
  "grid gap-x-8 gap-y-2 border-b border-rule py-6 min-[760px]:grid-cols-[11rem_minmax(0,1fr)] min-[1080px]:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1.5fr)]";
const rowDetails = "min-[760px]:col-start-2 min-[1080px]:col-start-3";
const dates = "font-mono text-[0.8125rem] text-ink-2 min-[760px]:pt-1.5";
const rowTitle = "font-display text-[1.45rem] leading-[1.1] font-semibold";

export default function AboutPage() {
  return (
    <div className="site-container pt-[clamp(2rem,5vw,4.5rem)]">
      <h1 className="font-display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-[0.9] font-semibold">
        About
      </h1>
      <p className="mt-5 max-w-[46rem] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55]">
        {profile.summary}
      </p>
      {profile.location && (
        <p className="mt-4 text-ink-2">
          {profile.location}
          {profile.locationNote && ` · ${profile.locationNote}`}
        </p>
      )}

      {howIWork.length > 0 && (
        <section aria-labelledby="how-title" className={section}>
          <SectionHeading marker="1" id="how-title" title="How I work" />
          <ol className="grid border-t border-ink min-[760px]:grid-cols-2">
            {howIWork.map((trait, i) => (
              <li
                key={trait.title}
                className="flex gap-4 border-b border-rule py-6 min-[760px]:odd:pr-8 min-[760px]:even:border-l min-[760px]:even:pl-8"
              >
                <span
                  aria-hidden="true"
                  className="mt-px inline-grid size-6 shrink-0 place-items-center rounded-full border border-ink font-mono text-xs leading-none font-medium"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className={rowTitle}>{trait.title}</h3>
                  <p className="mt-2 max-w-[60ch]">{trait.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {experience.length > 0 && (
        <section aria-labelledby="experience-title" className={section}>
          <SectionHeading marker="2" id="experience-title" title="Experience" />
          <ol className="border-t border-ink">
            {experience.map((job, i) => (
              <li key={i} className={row}>
                <p className={dates}>
                  {job.start === job.end ? job.start : `${job.start} – ${job.end}`}
                </p>
                <h3 className={rowTitle}>
                  {job.role} <span className="text-ink-2">·</span> {job.company}
                </h3>
                <ul
                  className={`${rowDetails} max-w-[70ch] list-[square] space-y-2 pl-5 text-base marker:text-ink-2`}
                >
                  {job.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}

      {profile.education && (
        <section aria-labelledby="education-title" className={section}>
          <SectionHeading marker="3" id="education-title" title="Education" />
          <div className="border-t border-ink">
            <div className={row}>
              <p className={dates}>
                {profile.education.start} – {profile.education.end}
              </p>
              <h3 className={rowTitle}>{profile.education.degree}</h3>
              <p className={`${rowDetails} text-ink-2`}>{profile.education.school}</p>
            </div>
          </div>
        </section>
      )}

      {skillGroups.length > 0 && (
        <section aria-labelledby="skills-title" className={section}>
          <SectionHeading marker="4" id="skills-title" title="Skills" />
          <dl className="border-t border-ink">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-x-8 gap-y-1 border-b border-rule py-4 min-[760px]:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <dt className="font-semibold">{group.label}</dt>
                <dd className="tech-line text-[0.9375rem] leading-relaxed">
                  {group.items.join(" / ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
