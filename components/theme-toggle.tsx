"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { siteCopy } from "@/content/site";

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const [switching, setSwitching] = useState(false);
  const switchingTimer = useRef<number | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const renderedDark = mounted && isDark;
  const actionLabel = renderedDark ? siteCopy.theme.lightOn : siteCopy.theme.lightOff;

  useEffect(() => {
    return () => {
      if (switchingTimer.current !== null) {
        window.clearTimeout(switchingTimer.current);
      }
    };
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    root.classList.add("theme-changing");
    setSwitching(true);
    setTheme(isDark ? "light" : "dark");
    if (switchingTimer.current !== null) {
      window.clearTimeout(switchingTimer.current);
    }
    switchingTimer.current = window.setTimeout(() => {
      root.classList.remove("theme-changing");
      setSwitching(false);
      switchingTimer.current = null;
    }, 680);
  }

  return (
    <Button
      className="theme-toggle"
      type="button"
      variant="ghost"
      size="icon"
      aria-label={actionLabel}
      aria-pressed={renderedDark}
      title={actionLabel}
      data-state={renderedDark ? "dark" : "light"}
      data-switching={switching}
      onClick={toggleTheme}
      disabled={!mounted}
    >
      <span className="theme-toggle-label" aria-hidden="true">
        <strong>{actionLabel}</strong>
        <small>{renderedDark ? siteCopy.theme.lightOnEn : siteCopy.theme.lightOffEn}</small>
      </span>
      <span className="theme-toggle-track" aria-hidden="true">
        <Sun className="theme-icon theme-sun" />
        <Moon className="theme-icon theme-moon" />
        <span className="theme-toggle-orb" />
      </span>
    </Button>
  );
}
