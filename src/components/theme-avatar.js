"use client";

import Image from "next/image";
import { portfolioData } from "@/data/portfolio";

export function ThemeAvatar({ size, priority = false }) {
  const lightSrc = portfolioData.avatarLight || portfolioData.avatar;
  const darkSrc = portfolioData.avatarDark || lightSrc;

  if (!lightSrc && !darkSrc) {
    return portfolioData.initials;
  }

  return (
    <>
      {lightSrc ? (
        <Image
          src={lightSrc}
          alt={portfolioData.name}
          width={size}
          height={size}
          unoptimized
          priority={priority}
          className="block h-full w-full object-cover dark:hidden"
        />
      ) : null}
      {darkSrc ? (
        <Image
          src={darkSrc}
          alt={portfolioData.name}
          width={size}
          height={size}
          unoptimized
          priority={priority}
          className="hidden h-full w-full object-cover dark:block"
        />
      ) : null}
    </>
  );
}
