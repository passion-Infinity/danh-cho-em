import { siteConfig } from "@/config/site";
import { isValidISO } from "./date";
import type { SavedInvitation } from "./types";

const str = (v: unknown, max = 600) => (typeof v === "string" ? v.slice(0, max) : "");

/** Reads and validates saved answers. Never throws. */
export function loadInvitation(): SavedInvitation | null {
  try {
    const raw = window.localStorage.getItem(siteConfig.storageKey);
    if (!raw) return null;
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (!isValidISO(data.date)) return null;
    const foodIds: string[] = siteConfig.foods.map((f) => f.id);
    const atmoIds: string[] = siteConfig.atmospheres.map((a) => a.id);
    const foods = Array.isArray(data.foods)
      ? data.foods.filter((f): f is string => typeof f === "string" && foodIds.includes(f))
      : [];
    const atmosphere = typeof data.atmosphere === "string" && atmoIds.includes(data.atmosphere)
      ? data.atmosphere
      : "";
    if (!foods.length || !atmosphere) return null;
    return {
      date: data.date,
      dateChoice: data.dateChoice === "custom" ? "custom" : "suggested",
      foods,
      atmosphere,
      place: str(data.place),
      time: str(data.time),
      requests: str(data.requests),
      message: str(data.message, 2000),
      savedAt: str(data.savedAt, 40),
      notified: data.notified === true,
      story: Array.isArray(data.story) ? data.story.filter((x): x is string => typeof x === "string").map((x) => x.slice(0, 200)).slice(0, 10) : [],
    };
  } catch {
    return null;
  }
}

/** Returns true when the answers were stored successfully. */
export function saveInvitation(value: SavedInvitation): boolean {
  try {
    window.localStorage.setItem(siteConfig.storageKey, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
