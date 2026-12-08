"use client";

import Image from "next/image";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

export function BackgroundBackdrop() {
  const [hasError, setHasError] = useState(false);
  const bg = portfolioData.background;
  const mediaSrc = bg?.src || bg?.gifSrc;

  if (!bg?.enabled || !mediaSrc || hasError) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 select-none bg-[var(--bg)]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none bg-[var(--bg)]"
    >
      <Image
        src={mediaSrc}
        alt=""
        fill
        unoptimized
        priority
        onError={() => setHasError(true)}
        style={{ opacity: bg.opacity ?? 0.65 }}
        className={`object-cover ${bg.blur ? "scale-105 blur-xs" : ""}`}
      />
      <div className="absolute inset-0 bg-[var(--bg)]/20 dark:bg-black/30" />
    </div>
  );
}
