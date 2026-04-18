"use client";

import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-lg border border-[color:var(--border)] bg-[color:var(--card)] px-3 py-1.5 text-sm text-[color:var(--foreground)] transition hover:border-[color:var(--accent)] hover:shadow-[0_0_0_1px_var(--accent)]"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
