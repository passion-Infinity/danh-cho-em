import { siteConfig } from "@/config/site";
import { parseISO, todayInTimezone } from "./date";

export type Phase = "before" | "today" | "after";

/** Where "today" sits relative to the birthday (= the invite date), in Vietnam time. */
export function birthdayPhase(): { phase: Phase; days: number } {
  const a = parseISO(todayInTimezone(siteConfig.timezone));
  const b = parseISO(siteConfig.inviteDate);
  const days = Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86400000);
  return { phase: days > 0 ? "before" : days === 0 ? "today" : "after", days };
}
