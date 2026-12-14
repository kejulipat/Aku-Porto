import { Briefcase, GraduationCap, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-divider";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      data-section-label="Experience"
      className="snap-section flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
    >
      <SectionHeader
        index="04"
        title="Experience & Education"
        subtitle="Organizations, committees, and academic journey at Universitas Negeri Semarang."
      />

      <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolioData.experience.map((item, idx) => {
            const isEdu = item.type === "Education";
            const Icon = isEdu
              ? GraduationCap
              : item.type === "Committee"
                ? Users
                : Briefcase;

            return (
              <Reveal key={`${item.role}-${item.period}`} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent-border)] sm:p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs text-[var(--accent)]">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-base font-semibold leading-snug text-[var(--fg)] sm:text-lg">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--accent)] sm:text-[13px]">
                      {item.organization}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)]/70 pt-3.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-0.5 font-mono text-xs text-[var(--fg-subtle)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
