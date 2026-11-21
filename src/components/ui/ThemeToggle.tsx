"use client";

import { Moon, Sun } from "@/components/ui/icons";

/**
 * Theme toggle. Both icons are rendered and swapped with CSS so the button
 * is correct on first paint (no hydration mismatch, no icon flicker).
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage blocked — the toggle still works for this page view */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-line-strong hover:bg-surface ${className}`}
    >
      <Moon size={18} className="dark:hidden" />
      <Sun size={18} className="hidden dark:block" />
    </button>
  );
}
