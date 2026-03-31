"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      suppressHydrationWarning
      className="
        fixed bottom-6 right-6 z-50
        flex items-center gap-2 px-4 py-2
        rounded-full border border-border
        bg-card text-card-foreground
        shadow-lg text-sm font-medium
        hover:border-gold hover:text-gold
        transition-all duration-300
      "
    >
      {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
