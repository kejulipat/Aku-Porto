"use client";

import { useState } from "react";
import { ArrowUpRight, FolderGit2, Pause, Play } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { ProjectCurtainGallery } from "@/components/project-curtain-gallery";
import { SectionHeader } from "@/components/section-divider";
import { portfolioData } from "@/data/portfolio";
import { sanitizeExternalUrl } from "@/lib/security";

const TICK_COUNT = 25;
const TICKS = Array.from({ length: TICK_COUNT }, (_, i) => i);

function ProjectCard({ project, index, isClone = false }) {
  const safeRepoUrl = sanitizeExternalUrl(project.repoUrl);
  const safeLiveUrl = sanitizeExternalUrl(project.liveUrl);
  const previewHref = safeLiveUrl || safeRepoUrl;
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      aria-hidden={isClone || undefined}
      className="group flex w-[82vw] max-w-[360px] shrink-0 flex-col justify-between border border-[var(--border-strong)] bg-[var(--surface)] p-4 text-left transition-colors duration-300 hover:border-[var(--accent-border)] sm:w-[400px] sm:max-w-none sm:p-5 md:w-[440px] lg:w-[460px]"
    >
      <div>
        {/* Top meta bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border)]/70 pb-3 font-mono text-[11px] sm:text-xs">
          <span className="inline-flex min-w-0 items-center gap-2 text-[var(--fg-muted)]">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <FolderGit2 className="h-3.5 w-3.5" />
            </span>
            <span className="text-[var(--accent)]">{indexLabel}</span>
            {project.category ? (
              <>
                <span>—</span>
                <span className="truncate">{project.category}</span>
              </>
            ) : null}
          </span>

          <span className="shrink-0 rounded border border-[var(--border)] bg-[var(--bg)]/70 px-2 py-0.5 text-[11px] text-[var(--fg-subtle)]">
            {project.year}
          </span>
        </div>

        {/* Media preview */}
        <div className="mt-3.5">
          <ProjectCurtainGallery
            title={project.title}
            images={
              project.images ??
              (project.image
                ? [{ src: project.image, caption: project.category }]
                : [])
            }
            href={previewHref}
            indexLabel={indexLabel}
            isClone={isClone}
            showInitialCurtain={false}
          />
        </div>

        {/* Text body */}
        <div className="mt-3.5">
          <h3 className="text-base font-semibold tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] sm:text-lg">
            {project.title}
          </h3>
          {project.role ? (
            <p className="mt-1 font-mono text-xs text-[var(--accent)] sm:text-[13px]">
              {project.role}
            </p>
          ) : null}
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex flex-col gap-3 border-t border-[var(--border)]/70 pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-subtle)] sm:text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2">
          {safeRepoUrl ? (
            <a
              href={safeRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isClone ? -1 : undefined}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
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
              tabIndex={isClone ? -1 : undefined}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-solid)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const projects = portfolioData.projects;
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="projects"
      data-section-label="Projects"
      className="snap-section relative flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
    >
      <SectionHeader
        index="03"
        title="Featured Projects"
        subtitle="Selected public repositories and live web deployments."
        action={
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3 w-3" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <a
              href={`https://github.com/${portfolioData.githubUsername}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
            >
              All Repos
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        }
      />

      <div className="flex flex-1 flex-col justify-between py-6 sm:py-8">
        {/* Top Tick-Bar Aesthetic Header */}
        <div className="flex justify-center px-5 sm:px-8" aria-hidden="true">
          <div className="flex items-center gap-[9px]">
            {TICKS.map((t) => (
              <span
                key={t}
                className={`h-3.5 w-px ${
                  t % 6 === 0
                    ? "bg-[var(--border-strong)]"
                    : "bg-[var(--border)]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Continuous Seamless Loop Track */}
        <div className="projects-marquee-wrap relative my-auto flex items-center overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          {/* Subtle Center Crosshair (+) */}
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 text-[var(--fg-subtle)]/30"
          >
            <path d="M10 2V18M2 10H18" stroke="currentColor" strokeWidth="1" />
          </svg>

          <div
            data-paused={isPaused ? "true" : "false"}
            className="projects-marquee-track relative z-10 flex w-max"
          >
            {/* Primary Set */}
            <div className="flex items-stretch gap-5 pr-5 md:gap-7 md:pr-7">
              {projects.map((project, idx) => (
                <ProjectCard
                  key={`a-${project.title}`}
                  project={project}
                  index={idx}
                />
              ))}
            </div>

            {/* Duplicate Set for Seamless Infinite Loop */}
            <div className="projects-marquee-clone flex items-stretch gap-5 pr-5 md:gap-7 md:pr-7">
              {projects.map((project, idx) => (
                <ProjectCard
                  key={`b-${project.title}`}
                  project={project}
                  index={idx}
                  isClone
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between px-5 font-mono text-[11px] text-[var(--fg-subtle)] sm:px-8">
          <span>
            {isPaused ? "Paused" : "Auto-gliding"} · Hover card to pause &amp; preview
          </span>
          <span>{String(projects.length).padStart(2, "0")} projects</span>
        </div>
      </div>
    </section>
  );
}
