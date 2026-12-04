import { isValidISO, type ISODate } from "./date";
import { siteConfig } from "@/config/site";

export type Stage = "lock" | "hook" | "ritual" | "gifts" | "pass";
export const STAGES: Stage[] = ["lock", "hook", "ritual", "gifts", "pass"];

/**
 * Everything we remember about her run. Fields marked "first" are written once
 * and never overwritten, so the host sees her real first instinct.
 */
export type Journey = {
  stage: Stage;
  startedAt?: string;
  /** First time: how she opened the envelope. */
  blow?: "swipe" | "tap";
  /** How many times she tried to press the "Để sau" button. */
  dodges: number;
  /** Gift card indexes opened, in order. */
  opened: number[];
  /** Her optional whispered wish (gift card 2). */
  wish: string;
  date?: ISODate;
  acceptedAt?: string;
  notified?: boolean;
  /** Set when her answers could not be stored on this device. */
  storageFailed?: boolean;
};

const empty = (): Journey => ({ stage: "lock", dodges: 0, opened: [], wish: "" });

const key = () => siteConfig.storageKey;
const unlockKey = () => `${siteConfig.storageKey}:unlocked`;

export function loadJourney(): Journey {
  try {
    const raw = window.localStorage.getItem(key());
    if (!raw) return empty();
    const d = JSON.parse(raw) as Record<string, unknown>;
    return {
      ...empty(),
      stage: STAGES.includes(d.stage as Stage) ? (d.stage as Stage) : "lock",
      startedAt: typeof d.startedAt === "string" ? d.startedAt : undefined,
      blow: d.blow === "swipe" || d.blow === "tap" ? d.blow : undefined,
      dodges: Number.isFinite(Number(d.dodges)) ? Math.max(0, Math.min(99, Number(d.dodges))) : 0,
      opened: Array.isArray(d.opened) ? d.opened.filter((n): n is number => n === 0 || n === 1 || n === 2) : [],
      wish: typeof d.wish === "string" ? d.wish.slice(0, 1000) : "",
      date: isValidISO(d.date) ? d.date : undefined,
      acceptedAt: typeof d.acceptedAt === "string" ? d.acceptedAt : undefined,
      notified: d.notified === true,
    };
  } catch {
    return empty();
  }
}

/** Returns false when the browser would not store it. Never throws. */
export function saveJourney(j: Journey): boolean {
  try {
    window.localStorage.setItem(key(), JSON.stringify(j));
    return true;
  } catch {
    return false;
  }
}

export function isUnlocked(): boolean {
  try {
    return window.localStorage.getItem(unlockKey()) === "1";
  } catch {
    return false;
  }
}
export function markUnlocked(): void {
  try {
    window.localStorage.setItem(unlockKey(), "1");
  } catch {
    /* ignore */
  }
}
