import { siteConfig } from "@/config/site";
import { emptyPlan, sanitizePlan, type Plan } from "@/plan/state";

/** Sáu chương sau lời mời: thứ tự đi tiếp và quay lại. */
export type Stage = "lock" | "hook" | "ritual" | "moments" | "choices" | "surprises" | "somewhere" | "date" | "pass";
export const STAGES: Stage[] = ["lock", "hook", "ritual", "moments", "choices", "surprises", "somewhere", "date", "pass"];

/** Tên sáu chương (thanh tiến trình). `pass` thuộc chương 6. */
export const CHAPTERS: { stage: Stage; name: string }[] = [
  { stage: "ritual", name: "Lời mời" },
  { stage: "moments", name: "Những điều nhỏ" },
  { stage: "choices", name: "Em thích gì" },
  { stage: "surprises", name: "Bất ngờ nhỏ" },
  { stage: "somewhere", name: "Một nơi có em" },
  { stage: "date", name: "Buổi hẹn của mình" },
];

/** Everything we remember about her run. */
export type Journey = {
  stage: Stage;
  startedAt?: string;
  /** First time: how she opened the envelope. */
  blow?: "swipe" | "tap";
  /** How many times she tried to press the "Để sau" button. */
  dodges: number;
  plan: Plan;
  /** Set when her answers could not be stored on this device. */
  storageFailed?: boolean;
};

const empty = (): Journey => ({ stage: "lock", dodges: 0, plan: emptyPlan() });

const key = () => siteConfig.storageKey;
const unlockKey = () => `${siteConfig.storageKey}:unlocked`;

export function loadJourney(): Journey {
  try {
    const raw = window.localStorage.getItem(key());
    if (!raw) return empty();
    const d = JSON.parse(raw) as Record<string, unknown>;
    // bản cũ: "game" nay là chương 2, "ticket" nay là chương 6
    const legacy: Record<string, Stage> = { game: "moments", ticket: "date" };
    const stage = (legacy[d.stage as string] ?? d.stage) as Stage;
    const plan = sanitizePlan(d.plan);
    return {
      ...empty(),
      stage: STAGES.includes(stage) ? (stage === "pass" && !plan.confirmed ? "date" : stage) : "lock",
      startedAt: typeof d.startedAt === "string" ? d.startedAt : undefined,
      blow: d.blow === "swipe" || d.blow === "tap" ? d.blow : undefined,
      dodges: Number.isFinite(Number(d.dodges)) ? Math.max(0, Math.min(99, Number(d.dodges))) : 0,
      plan,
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
