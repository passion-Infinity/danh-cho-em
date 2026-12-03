import { siteConfig } from "@/config/site";
import { parseISO } from "./date";
import type { SavedInvitation } from "./types";

const foodLabel = (id: string) => siteConfig.foods.find((f) => f.id === id)?.label ?? id;
const atmoLabel = (id: string) => siteConfig.atmospheres.find((a) => a.id === id)?.label ?? id;

/** Plain-text summary, used for the calendar description and "copy details". */
export function summaryText(v: SavedInvitation, dateLabel: string): string {
  const lines = [
    siteConfig.calendar.eventTitle,
    `When: ${dateLabel}${v.time ? `, ${v.time}` : ""}`,
    `Craving: ${v.foods.map(foodLabel).join(", ")}`,
    `Mood: ${atmoLabel(v.atmosphere)}`,
  ];
  if (v.place) lines.push(`A place I love: ${v.place}`);
  if (v.requests) lines.push(`Special requests: ${v.requests}`);
  if (v.message) lines.push(`My message: ${v.message}`);
  return lines.join("\n");
}

const escapeText = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Pulls "19:30" / "7pm" / "7:30 pm" out of free text, if present. */
function guessTime(text: string): { h: number; min: number } | null {
  const m = text.toLowerCase().match(/(\d{1,2})(?:[:h.](\d{2}))?\s*(am|pm)?/);
  if (!m) return null;
  let h = Number(m[1]);
  const min = m[2] ? Number(m[2]) : 0;
  if (m[3] === "pm" && h < 12) h += 12;
  if (m[3] === "am" && h === 12) h = 0;
  // A bare "7" almost certainly means the evening.
  if (!m[3] && !m[2] && h >= 1 && h <= 11) h += 12;
  if (h > 23 || min > 59) return null;
  return { h, min };
}

export function buildICS(v: SavedInvitation, dateLabel: string): string {
  const { y, m, d } = parseISO(v.date);
  const [defH, defM] = siteConfig.calendar.defaultStart.split(":").map(Number);
  const t = guessTime(v.time) ?? { h: defH, min: defM };
  const p = (n: number) => String(n).padStart(2, "0");
  // Floating local time: shows at the same wall-clock hour wherever it's opened.
  const start = `${y}${p(m)}${p(d)}T${p(t.h)}${p(t.min)}00`;
  const endDate = new Date(Date.UTC(y, m - 1, d, t.h + siteConfig.calendar.durationHours, t.min));
  const end = `${endDate.getUTCFullYear()}${p(endDate.getUTCMonth() + 1)}${p(endDate.getUTCDate())}T${p(
    endDate.getUTCHours(),
  )}${p(endDate.getUTCMinutes())}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//A Little Date for Us//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${stamp}-little-date@a-little-date-for-us`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeText(siteConfig.calendar.eventTitle)}`,
    `DESCRIPTION:${escapeText(summaryText(v, dateLabel))}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Our little date is tonight",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadICS(v: SavedInvitation, dateLabel: string): void {
  const blob = new Blob([buildICS(v, dateLabel)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "our-little-date.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
