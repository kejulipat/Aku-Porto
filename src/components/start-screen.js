"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const EXIT_DURATION_MS = 1050;
const REDUCED_EXIT_MS = 220;
const FONT_CYCLE_MS = 300;
const RIPPLE_COOLDOWN_MS = 175;
const RIPPLE_MIN_DISTANCE = 10;
const MAX_TRAIL_RIPPLES = 14;

const KINETIC_FONTS = [
  {
    id: "sans",
    fontFamily: "var(--font-geist-sans), sans-serif",
    className: "font-semibold tracking-tight",
  },
  {
    id: "serif",
    fontFamily: "var(--font-playfair), Georgia, serif",
    className: "italic font-semibold tracking-tight text-[1.04em]",
  },
  {
    id: "mono",
    fontFamily: "var(--font-geist-mono), monospace",
    className: "font-medium tracking-normal text-[0.92em]",
  },
  {
    id: "pixel",
    fontFamily: "var(--font-silkscreen), monospace",
    className: "font-normal tracking-tight text-[0.78em]",
  },
  {
    id: "display",
    fontFamily: "var(--font-syne), sans-serif",
    className: "font-bold tracking-tight text-[0.94em]",
  },
  {
    id: "script",
    fontFamily: "var(--font-caveat), cursive",
    className: "font-semibold tracking-normal text-[1.24em]",
  },
];

function parseHexToRgb(hex, fallback) {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    const r = Number.parseInt(clean[0] + clean[0], 16);
    const g = Number.parseInt(clean[1] + clean[1], 16);
    const b = Number.parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `${r}, ${g}, ${b}`;
    }
  }
  if (clean.length === 6) {
    const r = Number.parseInt(clean.slice(0, 2), 16);
    const g = Number.parseInt(clean.slice(2, 4), 16);
    const b = Number.parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `${r}, ${g}, ${b}`;
    }
  }
  return fallback;
}

/**
 * Minimalist click-to-enter start screen with a calm, velocity-scaled water ripple
 * trail, kinetic font cycling on "kejulipat", and an outward water-ripple fade-out.
 */
export function StartScreen() {
  const [phase, setPhase] = useState("idle"); // "idle" | "exiting" | "done"
  const [fontIndex, setFontIndex] = useState(0);
  const [rippleOrigin, setRippleOrigin] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const overlayRef = useRef(null);
  const canvasRef = useRef(null);
  const exitRafRef = useRef(0);
  const exitTimerRef = useRef(0);

  // Lock page scroll while the start gate is active, and restore immediately on exit.
  useEffect(() => {
    if (phase !== "idle") return;
    overlayRef.current?.focus({ preventScroll: true });
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Rapid kinetic font cycling (~300ms) on "kejulipat" while active.
  useEffect(() => {
    if (phase !== "idle" || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setFontIndex((prev) => (prev + 1) % KINETIC_FONTS.length);
    }, FONT_CYCLE_MS);
    return () => window.clearInterval(interval);
  }, [phase, prefersReducedMotion]);

  // Mouse-following water ripple trail rendered onto a lightweight 2D canvas.
  // Spawns are time-gated so faster mouse movement creates larger, calmer ripples
  // rather than spawning more ripples.
  useEffect(() => {
    if (phase === "done" || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const syncSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();

    const styles = window.getComputedStyle(document.documentElement);
    const accentRgb = parseHexToRgb(
      styles.getPropertyValue("--accent"),
      "94, 155, 120"
    );
    const fgRgb = parseHexToRgb(
      styles.getPropertyValue("--fg"),
      "244, 244, 245"
    );

    const ripples = [];
    let rafId = 0;
    let lastMoveX = null;
    let lastMoveY = null;
    let lastMoveTime = 0;
    let lastSpawnTime = 0;
    let distanceSinceSpawn = 0;
    let peakSpeedSinceSpawn = 0;

    let pointerActive = false;
    let targetX = width * 0.5;
    let targetY = height * 0.5;
    let curX = width * 0.5;
    let curY = height * 0.5;

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Soft ambient sheen following the cursor on the water surface
      if (pointerActive) {
        const dx = targetX - curX;
        const dy = targetY - curY;
        curX += dx * 0.1;
        curY += dy * 0.1;

        const glow = ctx.createRadialGradient(curX, curY, 0, curX, curY, 200);
        glow.addColorStop(0, `rgba(${accentRgb}, 0.085)`);
        glow.addColorStop(0.55, `rgba(${accentRgb}, 0.025)`);
        glow.addColorStop(1, `rgba(${accentRgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(curX - 200, curY - 200, 400, 400);
      }

      // Update & draw slow expanding water ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        const age = now - r.born;
        if (age >= r.life) {
          ripples.splice(i, 1);
          continue;
        }

        const t = age / r.life;
        // Gentle water-like deceleration curve
        const eased = 1 - Math.pow(1 - t, 2.2);
        const radius = r.startR + eased * (r.maxR - r.startR);
        const alpha = Math.pow(1 - t, 1.85) * r.opacity;

        // Primary outer water crest
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, r.lineWidth * (1 - t * 0.45));
        ctx.stroke();

        // Secondary inner echo ripple
        if (radius > 18) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius * 0.68, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${fgRgb}, ${(alpha * 0.36).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, r.lineWidth * 0.65 * (1 - t * 0.4));
          ctx.stroke();
        }

        // Third soft inner wake for larger fast-motion ripples
        if (r.intensity > 0.45 && radius > 42) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius * 0.42, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${accentRgb}, ${(alpha * 0.28).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      const pointerSettled =
        !pointerActive || Math.hypot(targetX - curX, targetY - curY) < 0.35;

      if (ripples.length > 0 || !pointerSettled) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch" || phase !== "idle") return;

      const now = performance.now();
      pointerActive = true;
      targetX = event.clientX;
      targetY = event.clientY;

      if (lastMoveX !== null && lastMoveY !== null) {
        const stepDist = Math.hypot(
          event.clientX - lastMoveX,
          event.clientY - lastMoveY
        );
        const dt = Math.max(8, now - lastMoveTime);
        const instantSpeed = stepDist / dt; // px per ms

        distanceSinceSpawn += stepDist;
        if (instantSpeed > peakSpeedSinceSpawn) {
          peakSpeedSinceSpawn = instantSpeed;
        }
      }

      lastMoveX = event.clientX;
      lastMoveY = event.clientY;
      lastMoveTime = now;

      const elapsedSinceSpawn = now - lastSpawnTime;
      if (
        elapsedSinceSpawn >= RIPPLE_COOLDOWN_MS &&
        distanceSinceSpawn >= RIPPLE_MIN_DISTANCE
      ) {
        // Normalize speed (0 = gentle drift, 1 = fast swipe) to scale size & life
        const avgSpeed = distanceSinceSpawn / Math.max(elapsedSinceSpawn, 1);
        const blendedSpeed = Math.max(peakSpeedSinceSpawn * 0.65, avgSpeed);
        const intensity = Math.min(1, Math.max(0, (blendedSpeed - 0.12) / 1.85));

        lastSpawnTime = now;
        distanceSinceSpawn = 0;
        peakSpeedSinceSpawn = 0;

        if (ripples.length >= MAX_TRAIL_RIPPLES) {
          ripples.shift();
        }

        ripples.push({
          x: event.clientX,
          y: event.clientY,
          born: now,
          life: 1750 + intensity * 1050, // 1.75s (slow) -> 2.8s (fast)
          startR: 6 + intensity * 10,
          maxR: 68 + intensity * 175, // 68px (slow) -> 243px (fast)
          opacity: 0.28 + intensity * 0.22,
          lineWidth: 1.0 + intensity * 0.75,
          intensity,
        });
      }

      scheduleFrame();
    };

    const handleResize = () => {
      syncSize();
      scheduleFrame();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [phase, prefersReducedMotion]);

  // Cleanup exit animation frames/timers on unmount.
  useEffect(() => {
    return () => {
      if (exitRafRef.current) window.cancelAnimationFrame(exitRafRef.current);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  const triggerExit = useCallback(
    (clientX, clientY) => {
      if (phase !== "idle") return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const hasValidPoint =
        Number.isFinite(clientX) &&
        Number.isFinite(clientY) &&
        (clientX > 0 || clientY > 0);
      const x = hasValidPoint ? clientX : vw * 0.5;
      const y = hasValidPoint ? clientY : vh * 0.5;

      const maxRadius =
        Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 140;

      setRippleOrigin({ x, y, maxRadius });
      setPhase("exiting");

      const overlay = overlayRef.current;
      if (prefersReducedMotion || !overlay) {
        exitTimerRef.current = window.setTimeout(() => {
          setPhase("done");
        }, REDUCED_EXIT_MS);
        return;
      }

      overlay.style.setProperty("--ripple-x", `${x}px`);
      overlay.style.setProperty("--ripple-y", `${y}px`);
      overlay.style.setProperty("--ripple-r", "0px");

      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / EXIT_DURATION_MS);
        const eased = 1 - Math.pow(1 - progress, 2.5);
        const currentR = eased * maxRadius;

        overlay.style.setProperty("--ripple-r", `${currentR.toFixed(1)}px`);

        if (progress > 0.64) {
          const fadeProgress = (progress - 0.64) / 0.36;
          overlay.style.opacity = String(Math.max(0, 1 - fadeProgress));
        }

        if (progress < 1) {
          exitRafRef.current = window.requestAnimationFrame(step);
        } else {
          exitRafRef.current = 0;
          setPhase("done");
        }
      };

      exitRafRef.current = window.requestAnimationFrame(step);
    },
    [phase, prefersReducedMotion]
  );

  const handleClick = (event) => {
    triggerExit(event.clientX, event.clientY);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerExit(0, 0);
    }
  };

  if (phase === "done") {
    return null;
  }

  const isExiting = phase === "exiting";
  const activeFont = prefersReducedMotion
    ? KINETIC_FONTS[0]
    : KINETIC_FONTS[fontIndex];

  return (
    <>
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Enter portfolio"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={`fixed inset-0 z-[100] flex select-none items-center justify-center overflow-hidden bg-[var(--bg)]/94 backdrop-blur-xl outline-none ${
          isExiting
            ? prefersReducedMotion
              ? "pointer-events-none opacity-0 transition-opacity duration-200"
              : "start-screen-water-mask pointer-events-none"
            : "cursor-pointer"
        }`}
      >
        {/* Lightweight 2D canvas for calm, velocity-scaled water ripple trail */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />

        {/* Stationary minimalist center typography: only "kejulipat" cycles fonts */}
        <div className="relative z-10">
          <p
            className={`inline-flex items-baseline gap-[0.34em] px-6 text-center text-2xl leading-none text-[var(--fg)] transition-[opacity,filter,transform] duration-500 ease-out sm:text-4xl ${
              isExiting ? "scale-[1.03] opacity-0 blur-[4px]" : "opacity-100"
            }`}
          >
            <span
              style={{ fontFamily: activeFont.fontFamily }}
              className={`inline-flex w-[5.5em] justify-end ${activeFont.className}`}
            >
              kejulipat
            </span>
            <span className="font-medium tracking-tight text-[var(--fg-muted)]">
              is here
            </span>
          </p>
        </div>
      </div>

      {/* Concentric water ripple rings emitted from the exact click origin */}
      {isExiting && rippleOrigin && !prefersReducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[101] overflow-hidden"
        >
          {/* Soft splash core at click origin */}
          <span
            className="water-drop-core absolute rounded-full"
            style={{
              left: `${rippleOrigin.x}px`,
              top: `${rippleOrigin.y}px`,
              width: "120px",
              height: "120px",
              background:
                "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)",
            }}
          />

          {/* Primary water wave crest */}
          <span
            className="water-ripple-ring absolute rounded-full border border-[var(--accent)]/60"
            style={{
              left: `${rippleOrigin.x}px`,
              top: `${rippleOrigin.y}px`,
              width: `${rippleOrigin.maxRadius * 2.1}px`,
              height: `${rippleOrigin.maxRadius * 2.1}px`,
              "--ring-duration": "960ms",
              "--ring-delay": "0ms",
              boxShadow: "0 0 24px -2px var(--accent-soft)",
            }}
          />

          {/* Secondary inner ripple */}
          <span
            className="water-ripple-ring absolute rounded-full border border-[var(--fg)]/25"
            style={{
              left: `${rippleOrigin.x}px`,
              top: `${rippleOrigin.y}px`,
              width: `${rippleOrigin.maxRadius * 1.95}px`,
              height: `${rippleOrigin.maxRadius * 1.95}px`,
              "--ring-duration": "1020ms",
              "--ring-delay": "120ms",
            }}
          />

          {/* Trailing soft water wake */}
          <span
            className="water-ripple-ring absolute rounded-full border-2 border-[var(--accent)]/25 blur-[1.5px]"
            style={{
              left: `${rippleOrigin.x}px`,
              top: `${rippleOrigin.y}px`,
              width: `${rippleOrigin.maxRadius * 1.8}px`,
              height: `${rippleOrigin.maxRadius * 1.8}px`,
              "--ring-duration": "1080ms",
              "--ring-delay": "240ms",
            }}
          />
        </div>
      ) : null}
    </>
  );
}
