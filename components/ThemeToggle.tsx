"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors ${
        dark
          ? "hover:bg-white/15 text-white/80"
          : "hover:bg-violet/10 text-violet/70 dark:text-white/70 dark:hover:bg-white/10"
      } ${className}`}
      aria-label="Toggle dark mode"
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
