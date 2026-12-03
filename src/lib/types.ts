import type { ISODate } from "./date";

export type SavedInvitation = {
  date: ISODate;
  /** Did she accept the suggested date or choose her own? */
  dateChoice: "suggested" | "custom";
  foods: string[];
  atmosphere: string;
  place: string;
  time: string;
  requests: string;
  message: string;
  savedAt: string;
  /** Set once the answers have been emailed successfully. */
  notified?: boolean;
  /** What she picked in the story chapters (for the host's eyes only). */
  story?: string[];
  /** Food duels she decided, e.g. "Hotpot over Seafood". */
  duels?: string[];
  /** 1–5 stars she gave her driver. */
  rating?: number;
  /** Her drawn signature as a small PNG data URL (stays on her device). */
  signature?: string;
};

export type DraftAnswers = Omit<SavedInvitation, "savedAt" | "notified">;
