import { siteConfig } from "@/config/site";

/**
 * Her very first instincts, recorded the first time she makes each choice and
 * never overwritten afterwards. Lets the host see what she *really* wanted even
 * if she plays around, goes back, or "redoes" things later.
 */
export type FirstPicks = {
  firstAt?: string;
  story?: string[];
  dateFirstClick?: string;
  dateAtNext?: string;
  foodFirstClick?: string;
  foodAtNext?: string[];
  atmoFirstClick?: string;
  atmoAtNext?: string;
  counts: { dateChanges: number; foodClicks: number; atmoClicks: number; submits: number };
};

const key = () => `${siteConfig.storageKey}:first`;
const empty = (): FirstPicks => ({ counts: { dateChanges: 0, foodClicks: 0, atmoClicks: 0, submits: 0 } });

export function readFirst(): FirstPicks {
  try {
    const raw = window.localStorage.getItem(key());
    if (!raw) return empty();
    const d = JSON.parse(raw) as FirstPicks;
    return { ...empty(), ...d, counts: { ...empty().counts, ...(d.counts ?? {}) } };
  } catch {
    return empty();
  }
}

/** Applies `fn` to the stored record. Use `once` inside to only set empty fields. */
export function patchFirst(fn: (p: FirstPicks, once: <K extends keyof FirstPicks>(k: K, v: FirstPicks[K]) => void) => void): void {
  try {
    const p = readFirst();
    if (!p.firstAt) p.firstAt = new Date().toISOString();
    fn(p, (k, v) => {
      if (p[k] === undefined) p[k] = v;
    });
    window.localStorage.setItem(key(), JSON.stringify(p));
  } catch {
    /* recording is best-effort and must never break the experience */
  }
}

const unlockKey = () => `${siteConfig.storageKey}:unlocked`;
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
