import { Briefcase, GraduationCap } from "lucide-react";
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
        subtitle="Academic foundation and hands-on web development work."
      />

      <div className="flex flex-1 flex-col justify-center px-5 py-4 sm:px-8 sm:py-6">
        <div className="relative space-y-4 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-[var(--border)] sm:space-y-6">
          {portfolioData.experience.map((item, idx) => {
            const isEdu = item.type === "Education";
            const Icon = isEdu ? GraduationCap : Briefcase;
            return (
              <Reveal key={`${item.role}-${item.period}`} delay={idx * 0.06}>
                <div className="relative pl-10">
                  <span className="absolute left-0 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 sm:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--fg)] sm:text-base">
                          {item.role}
                        </h3>
                        <p className="text-xs text-[var(--fg-muted)]">
                          {item.organization}
                        </p>
                      </div>
                      <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {item.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-subtle)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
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
