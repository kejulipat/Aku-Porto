"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  GraduationCap,
  ImageIcon,
  MapPin,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-divider";
import { portfolioData } from "@/data/portfolio";

const emptySubscribe = () => () => {};

function usePortalTarget() {
  return useSyncExternalStore(
    emptySubscribe,
    () => document.body,
    () => null
  );
}

function ExperienceTypeIcon({ type }) {
  if (type === "Education") {
    return <GraduationCap className="h-4 w-4" />;
  }
  if (type === "Committee") {
    return <Users className="h-4 w-4" />;
  }
  return <Briefcase className="h-4 w-4" />;
}

function ExperienceCard({ item, index, onOpen }) {
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition-colors duration-300 hover:border-[var(--accent-border)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:p-6"
    >
      <div className="w-full">
        {/* Top meta bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border)]/70 pb-3 font-mono text-[11px] sm:text-xs">
          <span className="inline-flex items-center gap-2 text-[var(--fg-muted)]">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <ExperienceTypeIcon type={item.type} />
            </span>
            <span className="text-[var(--accent)]">{indexLabel}</span>
            <span>—</span>
            <span>{item.type}</span>
          </span>

          <span className="rounded border border-[var(--border)] bg-[var(--bg)]/70 px-2 py-0.5 text-[11px] text-[var(--fg-subtle)]">
            {item.period}
          </span>
        </div>

        <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] sm:text-lg">
          {item.role}
        </h3>
        <p className="mt-1 font-mono text-xs text-[var(--accent)] sm:text-[13px]">
          {item.organization}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
          {item.summary}
        </p>
      </div>

      <div className="mt-5 flex w-full items-end justify-between gap-3 border-t border-[var(--border)]/70 pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="rounded border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-0.5 font-mono text-xs text-[var(--fg-subtle)]"
            >
              {skill}
            </span>
          ))}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--fg-subtle)] transition-colors group-hover:text-[var(--accent)]">
          <span>Details</span>
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}

function ExperienceDetailModal({ item, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const photos =
    item.photos && item.photos.length > 0
      ? item.photos
      : [
          { label: "Photo 01 · Documentation", src: null },
          { label: "Photo 02 · Activity", src: null },
          { label: "Photo 03 · Highlight", src: null },
        ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="experience-modal-title"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.24,
          ease: [0.22, 1, 0.36, 1],
        }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h3
              id="experience-modal-title"
              className="text-lg font-bold tracking-tight text-[var(--fg)] sm:text-xl"
            >
              {item.role}
            </h3>
            <p className="mt-1 font-mono text-xs text-[var(--accent)] sm:text-sm">
              {item.organization}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close experience detail"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--fg)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {/* Waktu & Lokasi */}
          <div className="grid grid-cols-1 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-[var(--fg-muted)]">
              <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                  Waktu
                </span>
                <span className="font-medium text-[var(--fg)]">
                  {item.period}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-[var(--fg-muted)]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                  Lokasi
                </span>
                <span className="font-medium text-[var(--fg)]">
                  {item.location || "Semarang, Jawa Tengah, Indonesia"}
                </span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <p className="mt-5 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
            {item.summary}
          </p>

          {/* Pengalaman / Highlights */}
          <div className="mt-5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
              Pengalaman &amp; Kontribusi
            </h4>
            {item.highlights?.length ? (
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Foto-Foto (Placeholder) */}
          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                Foto Dokumentasi
              </h4>
              <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
                PLACEHOLDER GALLERY
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {photos.map((photo, pIdx) => (
                <div
                  key={`${photo.label}-${pIdx}`}
                  className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5"
                >
                  {photo.src ? (
                    <Image
                      src={photo.src}
                      alt={photo.label}
                      fill
                      unoptimized
                      className="rounded object-cover"
                    />
                  ) : (
                    <div className="bg-dot-grid flex h-full w-full flex-col items-center justify-center gap-1.5 rounded border border-dashed border-[var(--border-strong)] bg-[var(--bg)]/70 px-2 text-center">
                      <ImageIcon className="h-4 w-4 text-[var(--accent)]/80" />
                      <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                        {photo.label}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ExperienceSection() {
  const items = portfolioData.experience;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const portalTarget = usePortalTarget();

  const selectedItem =
    selectedIndex !== null ? items[selectedIndex] ?? null : null;

  return (
    <section
      id="experience"
      data-section-label="Experience"
      className="snap-section flex min-h-[calc(100svh-3.5rem)] flex-col pb-16 md:pb-0"
    >
      <SectionHeader
        index="02"
        title="Experience & Education"
        subtitle="Organizations, committees, and academic journey at Universitas Negeri Semarang."
      />

      <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item, idx) => (
            <Reveal
              key={`${item.role}-${item.period}`}
              delay={idx * 0.05}
              className="h-full"
            >
              <ExperienceCard
                item={item}
                index={idx}
                onOpen={setSelectedIndex}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Pop-up Detail Modal rendered via Portal above Navbar */}
      {portalTarget
        ? createPortal(
            <AnimatePresence>
              {selectedItem && selectedIndex !== null ? (
                <ExperienceDetailModal
                  key={`${selectedItem.role}-${selectedIndex}`}
                  item={selectedItem}
                  onClose={() => setSelectedIndex(null)}
                />
              ) : null}
            </AnimatePresence>,
            portalTarget
          )
        : null}
    </section>
  );
}
