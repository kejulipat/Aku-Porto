import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-divider";
import { portfolioData } from "@/data/portfolio";
import { sanitizeExternalUrl } from "@/lib/security";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      data-section-label="Projects"
      className="snap-section flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
    >
      <SectionHeader
        index="03"
        title="Featured Projects"
        subtitle="Selected public repositories and live web deployments."
        action={
          <a
            href={`https://github.com/${portfolioData.githubUsername}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
          >
            All Repos
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        }
      />

      <div className="flex flex-1 flex-col justify-center py-4 sm:py-6">
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {portfolioData.projects.map((project, idx) => {
            const safeRepoUrl = sanitizeExternalUrl(project.repoUrl);
            const safeLiveUrl = sanitizeExternalUrl(project.liveUrl);
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <Reveal key={project.title} delay={idx * 0.05}>
                <article className="group px-5 py-5 transition-colors hover:bg-[var(--surface-hover)]/60 sm:px-8 sm:py-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3 sm:gap-3.5">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-colors">
                        <FolderGit2 className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-[var(--fg-subtle)]">
                            {indexLabel}
                          </span>
                          <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)] sm:text-xl">
                            {project.title}
                          </h3>
                          {project.category ? (
                            <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                              {project.category}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-[var(--fg-subtle)]">
                          {project.role ? `${project.role} · ` : ""}
                          {project.year}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {safeRepoUrl ? (
                        <a
                          href={safeRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          Code
                        </a>
                      ) : null}

                      {safeLiveUrl ? (
                        <a
                          href={safeLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-solid)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)]"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--fg-muted)] sm:pl-12 sm:text-[15px]">
                    {project.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5 sm:pl-12">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--fg-muted)] transition-colors group-hover:border-[var(--accent-border)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
