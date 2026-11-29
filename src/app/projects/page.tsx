import { projects } from "@/content/projects";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export default function ProjectsPage() {
  return (
    <div className="site-container pt-[clamp(2rem,5vw,4.5rem)]">
      {/* Same page-title treatment as /about. */}
      <h1 className="font-display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-[0.9] font-semibold">
        All projects
      </h1>
      <p className="mt-4 mb-[clamp(1.5rem,3vw,2.5rem)] font-mono text-[0.8125rem] text-ink-2">
        {projects.length} projects
      </p>
      <ProjectsExplorer projects={projects} />
    </div>
  );
}
