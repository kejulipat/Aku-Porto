import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-divider";
import { portfolioData } from "@/data/portfolio";

export function TechStackSection() {
  return (
    <section id="stack" data-section-label="Tech Stack">
      <SectionHeader
        index="05"
        title="Tech Stack"
        subtitle="Tools and technologies I use to ship fast, maintainable interfaces."
      />

      <div className="divide-y divide-[var(--border)]">
        {portfolioData.techStack.map((group, idx) => (
          <Reveal key={group.category} delay={idx * 0.05}>
            <div className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-[160px_1fr] sm:items-center sm:px-8">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {group.category}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
