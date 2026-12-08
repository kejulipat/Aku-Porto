"use client";

import Image from "next/image";
import { ArrowUpRight, Copy, Mail, MapPin } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { CopyEmailButton } from "@/components/copy-email-button";
import { DinoRunnerBanner } from "@/components/dino-runner-banner";
import { Reveal } from "@/components/reveal";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const showRunner = portfolioData.heroRunner?.enabled !== false;

  return (
    <section id="home" data-section-label="Home" className="relative">
      {/* Subtle architectural banner with looping Chrome T-Rex runner */}
      <div className="relative h-36 w-full overflow-hidden border-b border-[var(--border)] bg-dot-grid sm:h-40">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg)]/80" />
        {showRunner ? (
          <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <DinoRunnerBanner />
          </div>
        ) : null}
        <div className="relative z-10 flex h-full items-start justify-between px-5 pt-4 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {portfolioData.availability.label}
          </span>
          <span className="hidden font-mono text-[11px] text-[var(--fg-subtle)] sm:inline">
            ~/portfolio/home
          </span>
        </div>
      </div>

      {/* Profile identity block */}
      <div className="px-5 pb-7 pt-6 sm:px-8 sm:pb-9">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xl font-bold tracking-tight text-[var(--fg)] shadow-xs sm:h-20 sm:w-20 sm:text-2xl">
                {portfolioData.avatar ? (
                  <Image
                    src={portfolioData.avatar}
                    alt={portfolioData.name}
                    width={80}
                    height={80}
                    unoptimized
                    priority
                    className="h-full w-full object-cover"
                  />
                ) : (
                  portfolioData.initials
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                  {portfolioData.name}
                </h1>
                <p className="mt-1 text-sm text-[var(--fg-muted)] sm:text-base">
                  {portfolioData.role}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            {portfolioData.tagline}
          </p>

          {/* Compact metadata row */}
          <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-[var(--fg-muted)]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--fg-subtle)]" />
              <span className="truncate">{portfolioData.location}</span>
            </div>

            <a
              href={`https://github.com/${portfolioData.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)]"
            >
              <GitHubIcon className="h-3.5 w-3.5 shrink-0 text-[var(--fg-subtle)]" />
              <span className="truncate font-mono">
                github.com/{portfolioData.githubUsername}
              </span>
            </a>

            <CopyEmailButton
              email={portfolioData.email}
              className="flex cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left text-xs text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--fg-subtle)]" />
              <span className="truncate">{portfolioData.email}</span>
              <Copy className="ml-auto h-3 w-3 shrink-0 text-[var(--fg-subtle)]" />
            </CopyEmailButton>
          </div>

          {/* Action buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`https://github.com/${portfolioData.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub Profile
            </a>
            <CopyEmailButton
              email={portfolioData.email}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
