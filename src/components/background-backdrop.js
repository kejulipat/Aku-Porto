"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";
import { portfolioData } from "@/data/portfolio";

const VARIANT_STYLES = {
  dark: {
    baseClass: "bg-[#09090b]",
    overlayClass: "bg-black/30",
  },
  light: {
    baseClass: "bg-[#eceef3]",
    overlayClass: "bg-[#eceef3]/20",
  },
};

function BackdropLayer({
  variant,
  src,
  opacity,
  blur,
  hasError,
  onError,
  className = "",
  onAnimationEnd,
}) {
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.dark;

  return (
    <div
      onAnimationEnd={onAnimationEnd}
      className={`absolute inset-0 overflow-hidden ${styles.baseClass} ${className}`}
    >
      {!hasError && src ? (
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          priority
          onError={onError}
          style={{ opacity }}
          className={`object-cover ${blur ? "scale-105 blur-xs" : ""}`}
        />
      ) : null}
      <div className={`absolute inset-0 ${styles.overlayClass}`} />
    </div>
  );
}

export function BackgroundBackdrop() {
  const [failedThemes, setFailedThemes] = useState({
    dark: false,
    light: false,
  });
  const { themeTransition, clearThemeTransition } = useTheme();

  const bg = portfolioData.background;
  const darkSrc = bg?.darkSrc || bg?.src || bg?.gifSrc;
  const lightSrc = bg?.lightSrc || darkSrc;
  const isEnabled = Boolean(bg?.enabled && (darkSrc || lightSrc));

  useEffect(() => {
    if (!themeTransition) return;
    const transitionId = themeTransition.id;
    const timer = window.setTimeout(() => {
      clearThemeTransition(transitionId);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [themeTransition, clearThemeTransition]);

  if (!isEnabled) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 select-none bg-[var(--bg)]"
      />
    );
  }

  const darkOpacity = bg.opacity ?? 0.65;
  const lightOpacity = bg.lightOpacity ?? bg.opacity ?? 0.72;
  const markFailed = (themeKey) => () =>
    setFailedThemes((prev) =>
      prev[themeKey] ? prev : { ...prev, [themeKey]: true }
    );

  const outgoingVariant = themeTransition?.from;
  const outgoingSrc = outgoingVariant === "light" ? lightSrc : darkSrc;
  const outgoingOpacity =
    outgoingVariant === "light" ? lightOpacity : darkOpacity;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none bg-[var(--bg)]"
    >
      <BackdropLayer
        variant="light"
        src={lightSrc}
        opacity={lightOpacity}
        blur={bg.blur}
        hasError={failedThemes.light}
        onError={markFailed("light")}
        className="block dark:hidden"
      />
      <BackdropLayer
        variant="dark"
        src={darkSrc}
        opacity={darkOpacity}
        blur={bg.blur}
        hasError={failedThemes.dark}
        onError={markFailed("dark")}
        className="hidden dark:block"
      />
      {themeTransition ? (
        <BackdropLayer
          key={themeTransition.id}
          variant={outgoingVariant}
          src={outgoingSrc}
          opacity={outgoingOpacity}
          blur={bg.blur}
          hasError={failedThemes[outgoingVariant]}
          onError={markFailed(outgoingVariant)}
          className="z-10 bg-switch-fade-center"
          onAnimationEnd={() => clearThemeTransition(themeTransition.id)}
        />
      ) : null}
    </div>
  );
}
