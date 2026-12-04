import { siteConfig } from "@/config/site";
import { isValidISO, type ISODate } from "./date";

export type Stage = "lock" | "teaser" | "ritual" | "memories" | "boxes" | "scratch" | "rsvp" | "details" | "pass";
export const STAGES: Stage[] = ["lock", "teaser", "ritual", "memories", "boxes", "scratch", "rsvp", "details", "pass"];

/**
 * Everything we remember about her run. Fields marked "first" are written once
 * and never overwritten, so the host sees her real first instinct even if she
 * replays or fiddles with things.
 */
export type Journey = {
  stage: Stage;
  startedAt?: string;
  /** How she blew the candles out: first time only. */
  blow?: "swipe" | "mic" | "tap";
  keepsakesSeen: string[];
  /** Privilege ids assigned to boxes 0..2 (random once, then fixed). */
  /** Indexes of boxes in the order she opened them. */
  boxOrder: number[];
  /** Answers for the 3 boxes: [trip, buy, dream]. */
  boxes: { pick: string[]; note: string; done: boolean }[];
  scratchedAt?: string;
  /** Which dodge button she reached for first. */
  firstReach?: "no" | "maybe";
  dodges: number;
  /** Date she settled on and whether it was your date. */
  date?: ISODate;
  dateChoice?: "suggested" | "custom";
  acceptedAt?: string;
  foods: string[];
  mood: string;
  winter: string[];
  joy: string;
  note: string;
  savedAt?: string;
  notified?: boolean;
  /** Set when her answers could not be stored on this device. */
  storageFailed?: boolean;
};

const empty = (): Journey => ({
  stage: "lock",
  keepsakesSeen: [],
  boxOrder: [],
  boxes: [0, 1, 2].map(() => ({ pick: [], note: "", done: false })),
  dodges: 0,
  foods: [],
  mood: "",
  winter: [],
  joy: "",
  note: "",
});

const key = () => siteConfig.storageKey;
const unlockKey = () => `${siteConfig.storageKey}:unlocked`;
const strs = (v: unknown, n = 12) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").map((x) => x.slice(0, 80)).slice(0, n) : [];

export function loadJourney(): Journey {
  try {
    const raw = window.localStorage.getItem(key());
    if (!raw) return empty();
    const d = JSON.parse(raw) as Record<string, unknown>;
    const base = empty();
    const foodIds: string[] = siteConfig.foods.map((f) => f.id);
    const moodIds: string[] = siteConfig.moods.map((m) => m.id);
    return {
      ...base,
      stage: STAGES.includes(d.stage as Stage) ? (d.stage as Stage) : base.stage,
      startedAt: typeof d.startedAt === "string" ? d.startedAt : undefined,
      blow: d.blow === "swipe" || d.blow === "mic" || d.blow === "tap" ? d.blow : undefined,
      keepsakesSeen: strs(d.keepsakesSeen),
      boxes: [0, 1, 2].map((i) => {
        const raw = Array.isArray(d.boxes) ? (d.boxes[i] as Record<string, unknown> | undefined) : undefined;
        const opts = siteConfig.boxes[i].options.map((o) => o.id);
        return {
          pick: strs(raw?.pick, 3).filter((x) => opts.includes(x)),
          note: typeof raw?.note === "string" ? raw.note.slice(0, 600) : "",
          done: raw?.done === true,
        };
      }),
      boxOrder: Array.isArray(d.boxOrder) ? d.boxOrder.filter((n): n is number => n === 0 || n === 1 || n === 2) : [],
      scratchedAt: typeof d.scratchedAt === "string" ? d.scratchedAt : undefined,
      firstReach: d.firstReach === "no" || d.firstReach === "maybe" ? d.firstReach : undefined,
      dodges: Number.isFinite(Number(d.dodges)) ? Math.max(0, Math.min(99, Number(d.dodges))) : 0,
      date: isValidISO(d.date) ? d.date : undefined,
      dateChoice: d.dateChoice === "custom" ? "custom" : d.dateChoice === "suggested" ? "suggested" : undefined,
      acceptedAt: typeof d.acceptedAt === "string" ? d.acceptedAt : undefined,
      foods: strs(d.foods, 3).filter((f) => foodIds.includes(f)),
      mood: typeof d.mood === "string" && moodIds.includes(d.mood) ? d.mood : "",
      winter: strs(d.winter, 4).filter((w) => siteConfig.winter.some((x) => x.id === w)),
      joy: typeof d.joy === "string" ? d.joy.slice(0, 1000) : "",
      note: typeof d.note === "string" ? d.note.slice(0, 2000) : "",
      savedAt: typeof d.savedAt === "string" ? d.savedAt : undefined,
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
