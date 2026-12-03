import { siteConfig } from "@/config/site";
import { todayInTimezone } from "./date";

export type ExperienceMode = "invitation" | "birthday";

/**
 * Decides which experience to show.
 *  - before the birthday date  → invitation
 *  - on/after the birthday date → birthday  (so revisits keep working)
 * Comparing ISO strings lexicographically is safe for YYYY-MM-DD.
 */
export function modeForDate(todayISO: string): ExperienceMode {
  return todayISO >= siteConfig.birthdayDate ? "birthday" : "invitation";
}

export function currentMode(now: Date = new Date()): ExperienceMode {
  return modeForDate(todayInTimezone(siteConfig.timezone, now));
}

/** Optional private preview override via ?preview=birthday&key=... */
export function previewMode(search: string): ExperienceMode | null {
  const { enabled, key } = siteConfig.preview;
  if (!enabled) return null;
  const params = new URLSearchParams(search);
  const wanted = params.get("preview");
  if (params.get("key") !== key) return null;
  return wanted === "birthday" || wanted === "invitation" ? wanted : null;
}

/** True when the URL carries the private key, so the host can see delivery status. */
export function hasHostKey(search: string): boolean {
  const { enabled, key } = siteConfig.preview;
  return enabled && new URLSearchParams(search).get("key") === key;
}
