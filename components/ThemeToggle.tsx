"use client";

import { useLayoutEffect, useState } from "react";

/**
 * The switch between the light and the dark theme. The choice is kept in the browser.
 * Which icon shows is decided in CSS from the theme on <html>, so the button is right before the script loads.
 */
export function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(false);

  useLayoutEffect(() => {
    const root = document.documentElement;
    // The "not found" page is drawn in the browser, so the script in the page head has not run there.
    if (!root.dataset.theme) {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        // No saved choice can be read. The device setting is used.
      }
      const device = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.dataset.theme = saved === "light" || saved === "dark" ? saved : device;
    }
    setDark(root.dataset.theme === "dark");
  }, []);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // The browser may refuse to keep the choice. The theme still changes for this visit.
    }
    setDark(!dark);
  }

  return (
    <button
      type="button"
      className="button button-secondary button-icon"
      aria-label={label}
      aria-pressed={dark}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="theme-moon">
        <path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.6 6.6 0 0 0 9.7 9.7Z" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="theme-sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </svg>
    </button>
  );
}
