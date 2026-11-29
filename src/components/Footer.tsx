import { profile } from "@/content/profile";
import { getProjectBySlug } from "@/content/projects";

const cell =
  "min-w-0 border-b border-rule px-4.5 pt-4 pb-4.5 min-[720px]:even:border-l min-[1100px]:border-b-0 min-[1100px]:not-first:border-l";
const label = "mb-1.5 font-mono text-[0.8125rem] text-ink-2";
// Below 1100px no row of links wraps, so an ::after gives each link a 44px
// hit area without overlapping a neighbour, moving text or growing the focus ring.
const link =
  "relative underline decoration-rule underline-offset-4 transition-colors duration-150 hover:decoration-accent max-[1099px]:after:absolute max-[1099px]:after:inset-x-0 max-[1099px]:after:-inset-y-3.5";
const newTab = <span className="sr-only"> (opens in a new tab)</span>;

export function Footer() {
  const source = getProjectBySlug("ai-guided-portfolio")?.links.repo;
  const elsewhere = [
    { href: profile.links.github, label: "GitHub" },
    { href: profile.links.linkedin, label: "LinkedIn" },
    { href: profile.links.resume, label: "Resume (PDF)" },
  ].filter((item) => item.href);

  return (
    <footer className="mt-[clamp(4rem,8vw,7.5rem)] border-t border-ink pb-24">
      <div className="site-container">
        <dl className="grid grid-cols-1 border-x border-ink text-base min-[720px]:grid-cols-2 min-[1100px]:grid-cols-[1.3fr_1.2fr_1fr_1.2fr]">
          <div className={cell}>
            <dt className={label}>Built by</dt>
            <dd className="font-display text-2xl leading-[1.1] font-semibold">
              {profile.name}
            </dd>
            <dd>
              {profile.headline} · {profile.location}
            </dd>
          </div>
          <div className={cell}>
            <dt className={label}>Contact</dt>
            <dd className="[overflow-wrap:anywhere]">
              <a href={`mailto:${profile.email}`} className={link}>
                {profile.email}
              </a>
            </dd>
          </div>
          <div className={cell}>
            <dt className={label}>Elsewhere</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-4.5 gap-y-1">
                {elsewhere.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className={link}
                    >
                      {item.label}
                      {newTab}
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className={cell}>
            <dt className={label}>Built with</dt>
            <dd>
              Next.js, TypeScript, Tailwind CSS, and the Claude API for the
              guide.
              {source && (
                <>
                  {" "}
                  <a href={source} target="_blank" rel="noreferrer" className={link}>
                    Source code
                    {newTab}
                  </a>
                </>
              )}
            </dd>
          </div>
        </dl>
        <p className="pt-3.5 text-[0.9375rem] text-ink-2">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
