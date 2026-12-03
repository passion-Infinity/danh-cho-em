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
};

export type DraftAnswers = Omit<SavedInvitation, "savedAt" | "notified">;
