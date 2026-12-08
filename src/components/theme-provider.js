"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const ThemeContext = createContext({
  toggleTheme: () => {},
  themeTransition: null,
  clearThemeTransition: () => {},
});

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getSavedTheme() {
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }) {
  const [themeTransition, setThemeTransition] = useState(null);
  const transitionIdRef = useRef(0);

  const clearThemeTransition = useCallback((id) => {
    setThemeTransition((current) =>
      current && current.id === id ? null : current
    );
  }, []);

  const applyThemeTransition = useCallback((fromTheme, nextTheme) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setThemeTransition(null);
      return;
    }

    transitionIdRef.current += 1;
    setThemeTransition({
      id: transitionIdRef.current,
      from: fromTheme,
      to: nextTheme,
    });
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (event) => {
      if (getSavedTheme()) return;
      const root = document.documentElement;
      const isDark = root.classList.contains("dark");
      const fromTheme = isDark ? "dark" : "light";
      const nextTheme = event.matches ? "dark" : "light";

      if (fromTheme !== nextTheme) {
        applyThemeTransition(fromTheme, nextTheme);
        root.classList.toggle("dark", event.matches);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [applyThemeTransition]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const fromTheme = isDark ? "dark" : "light";
    const nextTheme = isDark ? "light" : "dark";

    applyThemeTransition(fromTheme, nextTheme);
    root.classList.toggle("dark", nextTheme === "dark");

    try {
      if (nextTheme === getSystemTheme()) {
        localStorage.removeItem("theme");
      } else {
        localStorage.setItem("theme", nextTheme);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [applyThemeTransition]);

  return (
    <ThemeContext.Provider
      value={{ toggleTheme, themeTransition, clearThemeTransition }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
