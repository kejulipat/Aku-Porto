"use client";

import { ArrowDown, ArrowUpRight, Copy, Mail, MapPin } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { CopyEmailButton } from "@/components/copy-email-button";
import { DinoRunnerBanner } from "@/components/dino-runner-banner";
import { Reveal } from "@/components/reveal";
import { ThemeAvatar } from "@/components/theme-avatar";
import { portfolioData } from "@/data/portfolio";

export function HeroSection({ highScore = 0 }) {
  const showRunner = portfolioData.heroRunner?.enabled !== false;

  return (
    <section
      id="home"
      data-section-label="Home"
      className="snap-section relative flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
    >
      {/* Subtle architectural banner with looping Chrome T-Rex runner */}
      <div className="relative h-40 w-full shrink-0 overflow-hidden border-b border-[var(--border)] bg-dot-grid sm:h-48 lg:h-56">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg)]/80" />
        {showRunner ? <DinoRunnerBanner highScore={highScore} /> : null}
        <div className="relative z-10 flex h-full items-start justify-end px-5 pt-4 sm:px-8">
          <span className="hidden font-mono text-xs text-[var(--accent)]/85 sm:inline">
            ~/portfolio/home
          </span>
        </div>
      </div>

      {/* Profile identity block */}
      <div className="flex flex-1 flex-col justify-between px-5 py-6 sm:px-8 sm:py-10">
        <div className="my-auto">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xl font-bold tracking-tight text-[var(--fg)] shadow-xs sm:h-24 sm:w-24 sm:text-2xl">
                  <ThemeAvatar size={96} priority />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                    {portfolioData.name}
                  </h1>
                  <p className="mt-1.5 text-sm font-medium text-[var(--fg-muted)] sm:text-base lg:text-lg">
                    {portfolioData.role}
                  </p>
                </div>
              </div>

              {portfolioData.availability?.label ? (
                <div className="inline-flex w-fit items-center gap-2 self-start rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs text-[var(--accent)] sm:self-center">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      portfolioData.availability.available
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--fg-subtle)]"
                    }`}
                  />
                  <span>{portfolioData.availability.label}</span>
                </div>
              ) : null}
            </div>

            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              {portfolioData.tagline}
            </p>

            {/* Compact metadata row */}
            <div className="mt-7 grid grid-cols-1 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="flex items-center gap-2.5 px-4 py-3 text-xs text-[var(--fg-muted)] sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="truncate">{portfolioData.location}</span>
              </div>

              <a
                href={`https://github.com/${portfolioData.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-3 text-xs text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] sm:text-sm"
              >
                <GitHubIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="truncate font-mono">
                  github.com/{portfolioData.githubUsername}
                </span>
              </a>

              <CopyEmailButton
                email={portfolioData.email}
                className="flex cursor-pointer items-center gap-2.5 px-4 py-3 text-left text-xs text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="truncate">{portfolioData.email}</span>
                <Copy className="ml-auto h-3.5 w-3.5 shrink-0 text-[var(--fg-subtle)]" />
              </CopyEmailButton>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)]"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`https://github.com/${portfolioData.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub Profile
              </a>
              <CopyEmailButton
                email={portfolioData.email}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)] hover:text-[var(--accent)]"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[var(--border)]/70 pt-3.5 font-mono text-xs text-[var(--fg-subtle)]">
          <span>00 · Overview</span>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
