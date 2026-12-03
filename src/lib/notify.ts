import { siteConfig } from "@/config/site";
import { formatLong } from "./date";
import type { SavedInvitation } from "./types";

const foodLabel = (id: string) => siteConfig.foods.find((f) => f.id === id)?.label ?? id;
const atmoLabel = (id: string) => siteConfig.atmospheres.find((a) => a.id === id)?.label ?? id;

/**
 * Emails her answers to the address in siteConfig.notify via FormSubmit.
 * Resolves true on success, false on any failure (never throws).
 */
export async function sendAnswers(v: SavedInvitation): Promise<boolean> {
  const n = siteConfig.notify;
  if (!n.enabled) return true;
  const targets = [n.endpointId, n.email].filter(Boolean);
  const body = JSON.stringify({
    _subject: n.subject,
    _template: "table",
    _captcha: "false",
    Date: `${formatLong(v.date)} (${v.dateChoice === "suggested" ? "she said yes to your day" : "she picked another day"})`,
    Craving: v.foods.map(foodLabel).join(", "),
    Mood: atmoLabel(v.atmosphere),
    "Preferred time": v.time || "-",
    "A place she loves": v.place || "-",
    "Special requests": v.requests || "-",
    "Her message": v.message || "-",
    "Story chapters": v.story?.length ? v.story.join("  |  ") : "-",
    "Answered at": v.savedAt,
  });
  for (const target of targets) {
    if (await post(target, body)) return true;
  }
  return false;
}

async function post(target: string, body: string): Promise<boolean> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body,
      signal: controller.signal,
    });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
    return data.success === undefined || data.success === true || data.success === "true";
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
