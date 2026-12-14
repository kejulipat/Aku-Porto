import { ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import { AboutFlipCard } from "@/components/about-flip-card";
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
import { SectionHeader } from "@/components/section-divider";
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

        {/* 01 · About */}
        <section
          id="about"
          data-section-label="About"
          className="snap-section flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
        >
          <SectionHeader
            index="01"
            title="About"
            subtitle="Who I am and what I enjoy building."
          />

          <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-8">
            <Reveal>
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_250px] md:gap-10 lg:grid-cols-[1fr_290px]">
                <div>
                  <div className="space-y-3.5 text-sm leading-relaxed text-[var(--fg-muted)] sm:space-y-4 sm:text-base">
                    {portfolioData.bio.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0
                            ? "text-base font-medium leading-relaxed text-[var(--fg)]/90 sm:text-lg"
                            : undefined
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-3.5">
                    {portfolioData.highlights.map((item, idx) => (
                      <div
                        key={item.label}
                        className={`rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-colors hover:border-[var(--accent-border)] sm:p-4 ${
                          idx === 2 ? "col-span-2 sm:col-span-1" : ""
                        }`}
                      >
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                          {item.label}
                        </span>
                        <p className="mt-1.5 text-sm font-semibold text-[var(--fg)] sm:text-base">
                          {item.value}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-[13px]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Portrait flip card */}
                <div className="flex flex-col items-center gap-2.5">
                  <AboutFlipCard />
                  <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                    Click card to flip · Sun / Moon
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 02 · Experience & Education (right below About Me) */}
        <ExperienceSection />

        <ProjectsSection />

        <TechStackSection />

        {/* 05 · Live GitHub Activity (at bottom above Contact) */}
        <section
          id="github"
          data-section-label="GitHub"
          className="snap-section flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
        >
          <SectionHeader
            index="05"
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

          <div className="flex flex-1 flex-col justify-center">
            <Suspense fallback={<GitHubActivitySkeleton />}>
              <GitHubActivity username={portfolioData.githubUsername} />
            </Suspense>
          </div>
        </section>

        <ContactFooter />
        </main>
      </div>
    </div>
  );
}
