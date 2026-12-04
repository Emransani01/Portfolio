"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const THEME_CHANGE_EVENT = "portfolio-theme-change";

function getTheme(): Theme {
  const attribute = document.documentElement.getAttribute("data-theme");

  if (attribute === "light" || attribute === "dark") {
    return attribute;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function getServerTheme(): Theme | null {
  return null;
}

export default function ThemeToggle({
  className = "",
  showLabel = false,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  // The server has no access to the visitor's theme, so it renders the
  // neutral state. The external store takes over after hydration.
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  useEffect(() => {
    // Follow the OS only while the visitor has not chosen a theme explicitly.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = window.localStorage.getItem("theme");
      } catch {
        stored = null;
      }
      if (stored === "light" || stored === "dark") return;

      applyTheme(event.matches ? "dark" : "light");
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    };

    media.addEventListener("change", onSystemChange);

    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  function toggleTheme() {
    const next: Theme = getTheme() === "dark" ? "light" : "dark";
    applyTheme(next);

    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies.
    }

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  const isDark = theme === "dark";
  const label = theme
    ? isDark
      ? "Switch to light theme"
      : "Switch to dark theme"
    : "Toggle color theme";
  const visibleLabel = isDark ? "Light mode" : "Dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`inline-flex items-center rounded-lg border border-line bg-card text-body transition-colors hover:border-accent hover:text-accent-text ${
        showLabel
          ? "h-11 w-full justify-start gap-2.5 px-3 text-sm font-medium"
          : "h-11 w-11 justify-center"
      } ${className}`}
    >
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
      <Moon className="block h-5 w-5 dark:hidden" aria-hidden="true" />
      {showLabel ? <span>{visibleLabel}</span> : null}
    </button>
  );
}
