import { siteConfig } from "@/config/site";

export type Stage = "lock" | "ritual" | "game" | "ticket";
export const STAGES: Stage[] = ["lock", "ritual", "game", "ticket"];

export type GameAnswer = { pick: string[]; text: string };

/**
 * Everything we remember about her run. Fields marked "first" are written once
 * and never overwritten, so the host sees her real first instinct.
 */
export type Journey = {
  stage: Stage;
  startedAt?: string;
  /** First time: how she opened the envelope. */
  blow?: "swipe" | "tap";
  /** Answers to the mini-game questions, in config order. */
  game: GameAnswer[];
  /** When she locked her answers (the silent send starts from here). */
  surveyAt?: string;
  /** When she confirmed the ticket. */
  acceptedAt?: string;
  /** Delivery receipts like "survey:telegram", so a retry never repeats a channel that already worked. */
  sentTo: string[];
  /** Set when her answers could not be stored on this device. */
  storageFailed?: boolean;
};

const emptyGame = (): GameAnswer[] => siteConfig.game.map(() => ({ pick: [], text: "" }));
const empty = (): Journey => ({ stage: "lock", game: emptyGame(), sentTo: [] });

const key = () => siteConfig.storageKey;
const unlockKey = () => `${siteConfig.storageKey}:unlocked`;

export function loadJourney(): Journey {
  try {
    const raw = window.localStorage.getItem(key());
    if (!raw) return empty();
    const d = JSON.parse(raw) as Record<string, unknown>;
    const g = Array.isArray(d.game) ? d.game : [];
    return {
      ...empty(),
      stage: STAGES.includes(d.stage as Stage) ? (d.stage as Stage) : "lock",
      startedAt: typeof d.startedAt === "string" ? d.startedAt : undefined,
      blow: d.blow === "swipe" || d.blow === "tap" ? d.blow : undefined,
      game: siteConfig.game.map((q, i) => {
        const r = (g[i] ?? {}) as Record<string, unknown>;
        const ids = q.options.map((o) => o.id);
        return {
          pick: Array.isArray(r.pick) ? r.pick.filter((x): x is string => typeof x === "string" && ids.includes(x)).slice(0, 2) : [],
          text: typeof r.text === "string" ? r.text.slice(0, 400) : "",
        };
      }),
      surveyAt: typeof d.surveyAt === "string" ? d.surveyAt : undefined,
      acceptedAt: typeof d.acceptedAt === "string" ? d.acceptedAt : undefined,
      sentTo: Array.isArray(d.sentTo) ? d.sentTo.filter((x): x is string => typeof x === "string").slice(0, 12) : [],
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
