import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-divider";
import { portfolioData } from "@/data/portfolio";

export function TechStackSection() {
  return (
    <section
      id="stack"
      data-section-label="Tech Stack"
      className="snap-section flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
    >
      <SectionHeader
        index="05"
        title="Tech Stack"
        subtitle="Tools and technologies I use to ship fast, maintainable interfaces."
      />

      <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolioData.techStack.map((group, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            return (
              <Reveal key={group.category} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent-border)] sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-tight text-[var(--fg)] sm:text-lg">
                        {group.category}
                      </h3>
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {indexLabel}
                      </span>
                    </div>

                    {group.description ? (
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                        {group.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-1.5 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:text-[13px]"
                      >
                        {tech}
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
