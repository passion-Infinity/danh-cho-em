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
};

export type DraftAnswers = Omit<SavedInvitation, "savedAt">;
