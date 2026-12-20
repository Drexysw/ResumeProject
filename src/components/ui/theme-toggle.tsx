"use client";

import { useSyncExternalStore } from "react";
import { THEME_EVENT, getTheme, toggleTheme, type Theme } from "@/lib/theme";

export function useTheme() {
  return useSyncExternalStore<Theme>(
    (onChange) => {
      window.addEventListener(THEME_EVENT, onChange);
      return () => window.removeEventListener(THEME_EVENT, onChange);
    },
    getTheme,
    () => "dark",
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`group relative grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg/30 hover:text-fg ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M12 4a8 8 0 0 1 0 16Z"
          fill="currentColor"
          className="origin-[12px_12px] transition-transform duration-500 ease-[var(--ease-out-expo)] rotate-180 dark:rotate-0"
        />
      </svg>
    </button>
  );
}
