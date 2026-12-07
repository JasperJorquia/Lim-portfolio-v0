"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./Providers";

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-secondary transition-colors hover:border-strong hover:text-primary"
    >
      {isDark ? (
        <Sun className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
