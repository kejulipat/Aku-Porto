"use client";

import { useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ThemeAvatar } from "@/components/theme-avatar";
import { portfolioData } from "@/data/portfolio";

const CX = 140;
const CY = 140;

function buildSunburstPath() {
  const numRays = 16;
  const step = (Math.PI * 2) / numRays;
  const rValley = 56.5;
  const pts = [];

  for (let i = 0; i < numRays; i += 1) {
    const angle = i * step;
    let rTip = 92;
    if (i % 4 === 0) rTip = 136;
    else if (i % 2 === 0) rTip = 114;

    const vAngle = angle - step / 2;
    const vx = (CX + rValley * Math.cos(vAngle)).toFixed(2);
    const vy = (CY + rValley * Math.sin(vAngle)).toFixed(2);
    const tx = (CX + rTip * Math.cos(angle)).toFixed(2);
    const ty = (CY + rTip * Math.sin(angle)).toFixed(2);

    const rCtrl = rValley + (rTip - rValley) * 0.16;
    const aLeft = angle - step * 0.055;
    const aRight = angle + step * 0.055;
    const c1x = (CX + rCtrl * Math.cos(aLeft)).toFixed(2);
    const c1y = (CY + rCtrl * Math.sin(aLeft)).toFixed(2);
    const c2x = (CX + rCtrl * Math.cos(aRight)).toFixed(2);
    const c2y = (CY + rCtrl * Math.sin(aRight)).toFixed(2);

    pts.push({ vx, vy, c1x, c1y, tx, ty, c2x, c2y });
  }

  let d = `M ${pts[0].vx} ${pts[0].vy} `;
  for (let i = 0; i < numRays; i += 1) {
    const cur = pts[i];
    const next = pts[(i + 1) % numRays];
    d += `Q ${cur.c1x} ${cur.c1y} ${cur.tx} ${cur.ty} Q ${cur.c2x} ${cur.c2y} ${next.vx} ${next.vy} `;
  }
  return `${d}Z`;
}

function buildCrescentPath() {
  const aStart = (-110 * Math.PI) / 180;
  const aEnd = (110 * Math.PI) / 180;
  const rOuter = 88;
  const sx = (CX + rOuter * Math.cos(aStart)).toFixed(2);
  const sy = (CY + rOuter * Math.sin(aStart)).toFixed(2);
  const ex = (CX + rOuter * Math.cos(aEnd)).toFixed(2);
  const ey = (CY + rOuter * Math.sin(aEnd)).toFixed(2);
  return `M ${sx} ${sy} A 88 88 0 1 1 ${ex} ${ey} A 85.68 85.68 0 1 0 ${sx} ${sy} Z`;
}

const SUNBURST_PATH = buildSunburstPath();
const CRESCENT_PATH = buildCrescentPath();

export function AboutFlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothTiltX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 260, damping: 24 });
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.14), transparent 58%)`;

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltY.set((px - 0.5) * 12);
    tiltX.set((0.5 - py) * 12);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div className="mx-auto w-full max-w-[140px] sm:max-w-[190px] md:max-w-[240px] lg:max-w-[280px]">
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? "Card back showing @kejulipat emblem. Click to flip to front."
            : "Profile card front. Click to flip to back."
        }
        onClick={toggleFlip}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: "1100px" }}
        className="group relative aspect-[3/4] w-full cursor-pointer select-none rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        <motion.div
          style={{
            transformStyle: "preserve-3d",
            rotateX: prefersReducedMotion ? 0 : smoothTiltX,
            rotateY: prefersReducedMotion ? 0 : smoothTiltY,
          }}
          className="relative h-full w-full"
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 260, damping: 24, mass: 0.9 }
            }
            style={{ transformStyle: "preserve-3d" }}
            className="relative h-full w-full"
          >
            {/* FRONT FACE — Portrait Photo Slot (Logo Placeholder) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
              className="absolute inset-0 flex flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-xs transition-colors group-hover:border-[var(--accent-border)] sm:p-2 md:p-2.5"
            >
              <div className="relative flex-1 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                <ThemeAvatar size={360} />
                {!prefersReducedMotion ? (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: glareBg }}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                ) : null}
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5 font-mono text-[9px] text-[var(--fg-subtle)] sm:mt-2 sm:px-1 sm:text-[10px] md:text-[11px]">
                <span className="truncate">@{portfolioData.handle}</span>
                <span className="inline-flex shrink-0 items-center gap-1 text-[var(--accent)]">
                  <span>ID · 01</span>
                  <RotateCw className="h-2.5 w-2.5 transition-transform duration-300 group-hover:rotate-90 sm:h-3 sm:w-3" />
                </span>
              </div>
            </div>

            {/* BACK FACE — Custom Figma Architectural Card Back (Light Sunburst / Dark Crescent) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="absolute inset-0 flex overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] p-1.5 shadow-xs transition-colors group-hover:border-[var(--accent-border)] sm:p-2 md:p-2.5"
            >
              <div className="relative flex flex-1 flex-col items-center justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 sm:p-2.5 md:p-3.5">
                {/* Architectural Crosshairs */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-[var(--border)]/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-[var(--border)]/45"
                />

                {/* Top Edge Bar */}
                <div className="relative z-10 flex w-full items-center justify-between gap-1 font-mono text-[6px] font-medium tracking-wider sm:text-[8px] md:text-[9.5px] lg:text-[10px]">
                  <span className="text-[var(--fg-subtle)]">KL // 01</span>
                  <span className="text-[var(--accent)]">
                    @{portfolioData.handle}
                  </span>
                </div>

                {/* Centered Celestial Ring + Logo Medallion */}
                <div className="relative z-10 flex w-full flex-1 items-center justify-center">
                  <div className="relative aspect-square w-[88%]">
                    {/* Outer Concentric Ring */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[var(--border)]/50"
                    />

                    {/* Light Mode: Connected 16-Ray Sunburst */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 280 280"
                      fill="none"
                      className="pointer-events-none absolute inset-0 block h-full w-full text-[var(--accent)]/90 dark:hidden"
                    >
                      <path d={SUNBURST_PATH} fill="currentColor" />
                    </svg>

                    {/* Dark Mode: Slim Crescent Moon */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 280 280"
                      fill="none"
                      className="pointer-events-none absolute inset-0 hidden h-full w-full text-[var(--accent)]/90 dark:block"
                    >
                      <path d={CRESCENT_PATH} fill="currentColor" />
                    </svg>

                    {/* Centered Logo Medallion */}
                    <div className="absolute left-1/2 top-1/2 aspect-square w-[38.6%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[var(--accent)]/55 bg-[var(--surface-muted)] p-[2.3%]">
                      <div className="h-full w-full overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg)]">
                        <ThemeAvatar size={140} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Edge Bar */}
                <div className="relative z-10 flex w-full items-center justify-between gap-1 font-mono text-[6px] font-medium tracking-wider text-[var(--fg-subtle)] sm:text-[8px] md:text-[9.5px] lg:text-[10px]">
                  <span className="truncate">INFORMATION SYSTEMS</span>
                  <span className="shrink-0">EST. 2026</span>
                </div>

                {!prefersReducedMotion ? (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: glareBg }}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
