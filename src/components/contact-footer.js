"use client";

import { ArrowUpRight, Globe, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/brand-icons";
import { CopyEmailButton } from "@/components/copy-email-button";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-divider";
import { portfolioData } from "@/data/portfolio";
import { sanitizeExternalUrl } from "@/lib/security";

const ICON_MAP = {
  github: GitHubIcon,
  mail: Mail,
  linkedin: LinkedInIcon,
  x: XIcon,
};

export function ContactFooter() {
  const safeMailtoHref = sanitizeExternalUrl(
    `mailto:${portfolioData.email}`,
    { allowMailto: true }
  );

  return (
    <footer
      id="contact"
      data-section-label="Contact"
      className="snap-section flex min-h-[calc(100svh-3.5rem)] flex-col pb-20 md:pb-0"
    >
      <SectionHeader
        index="06"
        title="Let's Connect"
        subtitle="Available for freelance projects, collaborations, or internship opportunities."
      />

      <div className="flex flex-1 flex-col justify-between px-5 py-6 sm:px-8 sm:py-8">
        <div className="my-auto">
          <Reveal>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-semibold text-[var(--fg)]">
                  Have a project or idea in mind?
                </h3>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">
                  Reach out directly via email or explore my repositories on GitHub.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {safeMailtoHref ? (
                  <a
                    href={safeMailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-3.5 py-2 text-xs font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)] sm:text-sm"
                  >
                    <Mail className="h-4 w-4" />
                    Send Email
                  </a>
                ) : null}
                <CopyEmailButton
                  email={portfolioData.email}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)] sm:text-sm"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
              {portfolioData.socials.map((social) => {
                const safeHref = sanitizeExternalUrl(social.href, {
                  allowMailto: true,
                });
                if (!safeHref) return null;

                const Icon = ICON_MAP[social.icon] || Globe;
                const isExternal = safeHref.startsWith("https://");
                return (
                  <a
                    key={social.label}
                    href={safeHref}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)]"
                  >
                    <span className="flex items-center gap-2 text-[var(--fg)]">
                      <Icon className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span className="font-medium">{social.label}</span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-[var(--fg-subtle)] group-hover:text-[var(--accent)]">
                      {social.handle}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
          </Reveal>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center font-mono text-[11px] text-[var(--fg-subtle)] sm:flex-row sm:text-left">
          <span>
            © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
          </span>
          <span>Built with Next.js, Tailwind CSS &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
}
