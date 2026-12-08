"use client";

import Image from "next/image";
import {
  FolderGit2,
  GitCommitHorizontal,
  Home,
  Layers,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { useTheme } from "@/components/theme-provider";
import { portfolioData } from "@/data/portfolio";

const desktopLinks = [
  { label: "About", href: "#about" },
  { label: "GitHub", href: "#github" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const mobileLinks = [
  { label: "Home", href: "#home", icon: Home },
  { label: "GitHub", href: "#github", icon: GitCommitHorizontal },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Stack", href: "#stack", icon: Layers },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function Navbar() {
  const { toggleTheme } = useTheme();

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-40 w-full md:px-14 lg:px-16">
        <div className="pointer-events-auto mx-auto flex h-14 w-full max-w-[var(--layout-max-width)] items-center justify-between border-x border-b border-[var(--border)] bg-[var(--bg)]/88 px-5 backdrop-blur-md sm:px-8">
          <a
            href="#home"
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-[var(--fg)] transition-opacity hover:opacity-80"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded border border-[var(--border-strong)] bg-[var(--surface)] text-xs">
              {portfolioData.avatar ? (
                <Image
                  src={portfolioData.avatar}
                  alt={portfolioData.name}
                  width={24}
                  height={24}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                portfolioData.initials
              )}
            </span>
            <span>{portfolioData.handle}</span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 md:flex"
            >
              {desktopLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2.5 py-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={`https://github.com/${portfolioData.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="block h-4 w-4 dark:hidden" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab bar inspired by ridwaanhall.com */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          {mobileLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
