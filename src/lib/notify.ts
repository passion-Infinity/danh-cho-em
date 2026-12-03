import { siteConfig } from "@/config/site";
import { formatLong } from "./date";
import { readFirst } from "./firstPicks";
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
  const f = readFirst();
  const changed =
    (f.foodFirstClick && !v.foods.includes(f.foodFirstClick)) ||
    (f.foodAtNext && f.foodAtNext.join() !== v.foods.join()) ||
    (f.atmoFirstClick && f.atmoFirstClick !== v.atmosphere) ||
    (f.atmoAtNext && f.atmoAtNext !== v.atmosphere) ||
    (f.dateAtNext && !f.dateAtNext.startsWith(v.date));
  const labelFoods = (ids?: string[]) => (ids?.length ? ids.map(foodLabel).join(", ") : "-");
  const body = JSON.stringify({
    _subject: n.subject,
    _template: "table",
    _captcha: "false",
    Date: `${formatLong(v.date)} (${v.dateChoice === "suggested" ? "she said yes to your day" : "she picked another day"})`,
    "Dinner (tournament winner, then runner-up)": v.foods.map(foodLabel).join("  >  "),
    "Food duels (in order)": v.duels?.length ? v.duels.join("  |  ") : "-",
    "Driver rating (pre-trip)": v.rating ? `${"★".repeat(v.rating)}${"☆".repeat(5 - v.rating)} (${v.rating}/5)` : "not rated",
    Signed: v.signature ? "yes" : "no",
    Mood: atmoLabel(v.atmosphere),
    "Preferred time": v.time || "-",
    "A place she loves": v.place || "-",
    "Special requests": v.requests || "-",
    "Her message": v.message || "-",
    "Story chapters": v.story?.length ? v.story.join("  |  ") : "-",
    "Answered at": v.savedAt,
    "FIRST INSTINCT · date (first click)": f.dateFirstClick || "-",
    "FIRST INSTINCT · date (when she pressed Next)": f.dateAtNext || "-",
    "FIRST INSTINCT · first food she tapped": f.foodFirstClick ? foodLabel(f.foodFirstClick) : "-",
    "FIRST INSTINCT · food (when she pressed Next)": labelFoods(f.foodAtNext),
    "FIRST INSTINCT · first mood she tapped": f.atmoFirstClick ? atmoLabel(f.atmoFirstClick) : "-",
    "FIRST INSTINCT · mood (when she pressed Next)": f.atmoAtNext ? atmoLabel(f.atmoAtNext) : "-",
    "Changed her mind?": changed ? "Yes! Her final answers differ from her first instinct" : "No, same as her first instinct",
    "Taps (food / mood / date changes / submits)": `${f.counts.foodClicks} / ${f.counts.atmoClicks} / ${f.counts.dateChanges} / ${f.counts.submits}`,
    "First story picks (kept from her first run)": f.story?.length ? f.story.join("  |  ") : "-",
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
