import { ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import { ContactFooter } from "@/components/contact-footer";
import { ExperienceSection } from "@/components/experience-section";
import {
  GitHubActivity,
  GitHubActivitySkeleton,
} from "@/components/github-activity";
import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import { Reveal } from "@/components/reveal";
import { HatchDivider, SectionHeader } from "@/components/section-divider";
import { TechStackSection } from "@/components/tech-stack-section";
import { portfolioData } from "@/data/portfolio";
import { getGitHubContributions } from "@/lib/github";

export default async function Home() {
  const githubContrib = await getGitHubContributions(portfolioData.githubUsername);

  return (
    <div className="relative z-0 min-h-screen text-[var(--fg)] md:px-14 lg:px-16">
      <div className="layout-shadow mx-auto flex min-h-screen w-full max-w-[var(--layout-max-width)] flex-col border-x border-[var(--border)]">
        <Navbar />

        <main className="flex-1 bg-[var(--bg)]/92 backdrop-blur-md">
        <HeroSection highScore={githubContrib.total} />

        <HatchDivider />

        {/* 01 · About */}
        <section id="about" data-section-label="About">
          <SectionHeader
            index="01"
            title="About"
            subtitle="Who I am and what I enjoy building."
          />

          <div className="px-5 py-6 sm:px-8">
            <Reveal>
              <div className="space-y-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {portfolioData.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {portfolioData.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-colors hover:border-[var(--accent-border)]"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      {item.label}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[var(--fg)]">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <HatchDivider />

        {/* 02 · Live GitHub Activity */}
        <section id="github" data-section-label="GitHub">
          <SectionHeader
            index="02"
            title="GitHub Activity"
            subtitle="Live commit contributions from the past 12 months."
            action={
              <a
                href={`https://github.com/${portfolioData.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
              >
                @{portfolioData.githubUsername}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            }
          />

          <Suspense fallback={<GitHubActivitySkeleton />}>
            <GitHubActivity username={portfolioData.githubUsername} />
          </Suspense>
        </section>

        <HatchDivider />

        <ProjectsSection />

        <HatchDivider />

        <ExperienceSection />

        <HatchDivider />

        <TechStackSection />

        <HatchDivider />

        <ContactFooter />
        </main>
      </div>
    </div>
  );
}
