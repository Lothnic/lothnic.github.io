"use client";

import { Moon, Sun } from "lucide-react";

/** The class on <html> is the only record of the theme, so the page never flashes the wrong one. */
export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    } catch {
      // Storage is blocked: the choice lasts until the next page load.
    }
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark">
      <Sun className="hidden dark:block" size={17} strokeWidth={1.75} aria-hidden="true" />
      <Moon className="dark:hidden" size={17} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
