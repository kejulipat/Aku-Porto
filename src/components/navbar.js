"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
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

const ALL_SECTION_IDS = [
  "home",
  "about",
  "github",
  "projects",
  "experience",
  "stack",
  "contact",
];

const desktopLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "github", label: "GitHub", href: "#github" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
];

const mobileLinks = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "github", label: "GitHub", href: "#github", icon: GitCommitHorizontal },
  { id: "projects", label: "Projects", href: "#projects", icon: FolderGit2 },
  { id: "stack", label: "Stack", href: "#stack", icon: Layers },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

const DESKTOP_SECTION_MAP = {
  home: "home",
  about: "about",
  github: "github",
  projects: "projects",
  experience: "experience",
  stack: "experience",
  contact: "contact",
};

const MOBILE_SECTION_MAP = {
  home: "home",
  about: "home",
  github: "github",
  projects: "projects",
  experience: "projects",
  stack: "stack",
  contact: "contact",
};

export function Navbar() {
  const { toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const prefersReducedMotion = useReducedMotion();
  const clickLockRef = useRef(null);
  const lockTimerRef = useRef(0);
  const syncActiveSectionRef = useRef(() => {});

  useEffect(() => {
    const getCurrentSection = () => {
      if (window.scrollY <= 40) {
        return "home";
      }

      const scrollHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      if (window.scrollY + window.innerHeight >= scrollHeight - 24) {
        return "contact";
      }

      const triggerLine = Math.max(
        110,
        Math.min(window.innerHeight * 0.28, 200)
      );

      let current = "home";
      for (const id of ALL_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = id;
        }
      }

      return current;
    };

    const syncActiveSection = () => {
      if (
        clickLockRef.current &&
        performance.now() < clickLockRef.current.expiresAt
      ) {
        return;
      }
      clickLockRef.current = null;
      setActiveSection(getCurrentSection());
    };

    syncActiveSectionRef.current = syncActiveSection;

    const clearClickLock = () => {
      clickLockRef.current = null;
      if (lockTimerRef.current) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = 0;
      }
    };

    let rafId = 0;
    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncActiveSection();
      });
    };

    syncActiveSection();

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    window.addEventListener("hashchange", syncActiveSection);
    window.addEventListener("wheel", clearClickLock, { passive: true });
    window.addEventListener("touchstart", clearClickLock, { passive: true });

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleSync);
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("hashchange", syncActiveSection);
      window.removeEventListener("wheel", clearClickLock);
      window.removeEventListener("touchstart", clearClickLock);
      if (resizeObserver) resizeObserver.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (lockTimerRef.current) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = 0;
      }
    };
  }, []);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    if (lockTimerRef.current) {
      window.clearTimeout(lockTimerRef.current);
    }
    clickLockRef.current = {
      id,
      expiresAt: performance.now() + 750,
    };
    lockTimerRef.current = window.setTimeout(() => {
      clickLockRef.current = null;
      lockTimerRef.current = 0;
      syncActiveSectionRef.current();
    }, 780);
  };

  const pillTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 380, damping: 32, mass: 0.8 };

  const desktopActiveId = DESKTOP_SECTION_MAP[activeSection] ?? "home";
  const isContactActive = desktopActiveId === "contact";
  const mobileActiveId = MOBILE_SECTION_MAP[activeSection] ?? "home";

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-md">
        <div className="flex h-14 w-full items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            onClick={() => handleLinkClick("home")}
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
            <LayoutGroup id="navbar-desktop">
              <nav
                aria-label="Primary navigation"
                className="hidden items-center gap-1 md:flex"
              >
                {desktopLinks.map((item) => {
                  const isActive = desktopActiveId === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => handleLinkClick(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative inline-flex h-8 items-center rounded-md px-2.5 text-sm transition-colors ${
                        isActive
                          ? "font-medium text-[var(--accent-fg)]"
                          : "text-[var(--fg-muted)] hover:bg-[var(--surface-hover)]/70 hover:text-[var(--fg)]"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="navbar-desktop-highlight"
                          transition={pillTransition}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-md bg-[var(--accent-solid)]"
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-4 w-px bg-[var(--border)] md:block"
              />

              <a
                href="#contact"
                onClick={() => handleLinkClick("contact")}
                aria-label="Contact"
                title="Contact"
                aria-current={isContactActive ? "location" : undefined}
                className={`relative inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
                  isContactActive
                    ? "border-transparent bg-transparent text-[var(--accent-fg)] max-md:border-[var(--accent-solid)] max-md:bg-[var(--accent-solid)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                }`}
              >
                {isContactActive ? (
                  <motion.span
                    layoutId="navbar-desktop-highlight"
                    transition={pillTransition}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px hidden rounded-md bg-[var(--accent-solid)] md:block"
                  />
                ) : null}
                <Mail className="relative z-10 h-4 w-4" />
              </a>
            </LayoutGroup>

            <a
              href={`https://github.com/${portfolioData.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="block h-4 w-4 dark:hidden" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab bar inspired by ridwaanhall.com */}
      <LayoutGroup id="navbar-mobile">
        <nav
          aria-label="Mobile bottom navigation"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-5">
            {mobileLinks.map((item) => {
              const Icon = item.icon;
              const isActive = mobileActiveId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 rounded-lg py-2.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "text-[var(--accent-fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-mobile-highlight"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-1 inset-y-1 rounded-lg bg-[var(--accent-solid)]"
                    />
                  ) : null}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      </LayoutGroup>
    </>
  );
}
