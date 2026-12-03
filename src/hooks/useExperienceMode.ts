"use client";

import { useEffect, useState } from "react";
import { currentMode, previewMode, type ExperienceMode } from "@/lib/mode";

/**
 * Resolves the experience from the real date on every load, and again whenever
 * the tab becomes visible, so a page left open overnight still switches.
 * `null` means "not decided yet" (first client render) → show the loader.
 */
export function useExperienceMode(): ExperienceMode | null {
  const [mode, setMode] = useState<ExperienceMode | null>(null);

  useEffect(() => {
    const resolve = () => {
      const preview = previewMode(window.location.search);
      setMode(preview ?? currentMode());
    };
    resolve();
    const onVisible = () => document.visibilityState === "visible" && resolve();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", resolve);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", resolve);
    };
  }, []);

  return mode;
}
