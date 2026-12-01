"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const SYSTEM_DARK = "(prefers-color-scheme: dark)";

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme, animate = false) {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  const swap = () => {
    // Suspend CSS transitions so every element changes colour in one frame.
    root.classList.add("theme-switching");
    root.dataset.theme = theme;
    window.getComputedStyle(root).getPropertyValue("color");
    requestAnimationFrame(() => root.classList.remove("theme-switching"));
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Where supported, cross-fade between the two themes (see globals.css).
  if (animate && !reduce && "startViewTransition" in document) {
    document.startViewTransition(swap);
  } else {
    swap();
  }
}

function subscribe(onChange: () => void) {
  // Any change to data-theme, from this tab or the listeners below.
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  // Follow the operating system until the visitor makes a choice.
  const system = window.matchMedia(SYSTEM_DARK);
  const onSystemChange = () => {
    if (!savedTheme()) applyTheme(system.matches ? "dark" : "light");
  };
  system.addEventListener("change", onSystemChange);

  // Keep other open tabs in step.
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY && (e.newValue === "light" || e.newValue === "dark")) {
      applyTheme(e.newValue);
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    observer.disconnect();
    system.removeEventListener("change", onSystemChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Light/dark switch. The icon is chosen in CSS, so it is right before hydration. */
export function ThemeToggle({ className }: { className?: string }) {
  // null on the server: the theme is only known once the head script has run.
  const theme = useSyncExternalStore(subscribe, currentTheme, () => null);
  const isDark = theme === "dark";

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next, true);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode): the choice lasts for this page.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={theme ? isDark : undefined}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-grid h-10 w-10 shrink-0 place-items-center rounded-[3px] border border-line text-navy-900 transition-colors hover:border-navy-900",
        className,
      )}
    >
      {/* Moon in the light theme, sun in the dark theme. */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="dark:hidden"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden
        className="hidden dark:block"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
