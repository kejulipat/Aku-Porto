"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const CURTAIN_EASE = [0.77, 0, 0.175, 1];

export function ProjectCurtainGallery({
  title,
  images,
  href,
  indexLabel,
  isClone = false,
  showInitialCurtain = true,
}) {
  const prefersReducedMotion = useReducedMotion();
  const slides = images && images.length > 0 ? images : [];
  const hasMultiple = slides.length > 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!hasMultiple || !isHovered || prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [hasMultiple, isHovered, prefersReducedMotion, slides.length]);

  if (slides.length === 0) return null;

  const goTo = (nextIdx, dir) => {
    setDirection(dir);
    setActiveIndex((nextIdx + slides.length) % slides.length);
  };

  const currentSlide = slides[activeIndex] || slides[0];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-colors group-hover:border-[var(--accent-border)]"
    >
      {/* Interactive slide stage with Curtain Wipe transitions */}
      <AnimatePresence initial={false} mode="sync" custom={direction}>
        <motion.div
          key={currentSlide.src}
          custom={direction}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  clipPath:
                    direction >= 0
                      ? "inset(0 100% 0 0)"
                      : "inset(0 0 0 100%)",
                }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { clipPath: "inset(0 0% 0 0)" }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  clipPath:
                    direction >= 0
                      ? "inset(0 0 0 100%)"
                      : "inset(0 100% 0 0)",
                }
          }
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.62,
            ease: CURTAIN_EASE,
          }}
          className="absolute inset-0"
        >
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isClone ? -1 : undefined}
              aria-label={`Open ${title} — ${currentSlide.caption || "Preview"}`}
              className="block h-full w-full"
            >
              <Image
                src={currentSlide.src}
                alt={`${title} — ${currentSlide.caption || "preview"}`}
                fill
                unoptimized
                sizes="(max-width: 640px) 82vw, 460px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </a>
          ) : (
            <Image
              src={currentSlide.src}
              alt={`${title} — ${currentSlide.caption || "preview"}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 82vw, 460px"
              className="object-cover object-top"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Initial Scroll-In Curtain Reveal */}
      {showInitialCurtain && !isClone && !prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.72, ease: CURTAIN_EASE }}
          style={{ transformOrigin: "right center" }}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between bg-[var(--surface-muted)] px-3"
        >
          <span className="border-l-2 border-[var(--accent)] pl-2 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
            {`${indexLabel} // PREVIEW`}
          </span>
        </motion.div>
      ) : null}

      {/* Curtain Accent Wipe Edge on Slide Change */}
      {!prefersReducedMotion && hasMultiple ? (
        <motion.span
          key={`wipe-${activeIndex}`}
          aria-hidden="true"
          initial={{ left: direction >= 0 ? "0%" : "100%", opacity: 0.95 }}
          animate={{ left: direction >= 0 ? "100%" : "0%", opacity: 0 }}
          transition={{ duration: 0.62, ease: CURTAIN_EASE }}
          className="pointer-events-none absolute bottom-0 top-0 z-10 w-[2px] bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"
        />
      ) : null}

      {/* Bottom caption + gallery controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-2.5 pb-2 pt-6">
        <span className="truncate font-mono text-[10px] text-white/90">
          {currentSlide.caption}
        </span>

        {hasMultiple ? (
          <div className="pointer-events-auto flex shrink-0 items-center gap-1">
            <button
              type="button"
              tabIndex={isClone ? -1 : undefined}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                goTo(activeIndex - 1, -1);
              }}
              aria-label={`Previous ${title} photo`}
              className="flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-white/20 bg-black/55 text-white/90 backdrop-blur-xs transition-colors hover:border-[var(--accent)] hover:bg-black/80"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
            <span className="px-0.5 font-mono text-[10px] tabular-nums text-white/90">
              {activeIndex + 1}/{slides.length}
            </span>
            <button
              type="button"
              tabIndex={isClone ? -1 : undefined}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                goTo(activeIndex + 1, 1);
              }}
              aria-label={`Next ${title} photo`}
              className="flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-white/20 bg-black/55 text-white/90 backdrop-blur-xs transition-colors hover:border-[var(--accent)] hover:bg-black/80"
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
