import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { parseISO, type ISODate } from "./date";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

export function buildICS(date: ISODate): string {
  const { y, m, d } = parseISO(date);
  const [h, min] = siteConfig.startTime.split(":").map(Number);
  const p = (n: number) => String(n).padStart(2, "0");
  const start = `${y}${p(m)}${p(d)}T${p(h)}${p(min)}00`;
  const e = new Date(Date.UTC(y, m - 1, d, h + siteConfig.durationHours, min));
  const end = `${e.getUTCFullYear()}${p(e.getUTCMonth() + 1)}${p(e.getUTCDate())}T${p(e.getUTCHours())}${p(e.getUTCMinutes())}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const s = siteConfig.secret;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//A Little Date for Us//VI",
    "BEGIN:VEVENT",
    `UID:${stamp}@a-little-date-for-us`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${esc(copy.calendarEvent.title)}`,
    `LOCATION:${esc(s.place)}`,
    `DESCRIPTION:${esc(`${copy.pass.dress}: ${s.dressCode}\n${copy.pass.pickup}: ${s.pickup}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(copy.calendarEvent.alarm)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadICS(date: ISODate): void {
  const url = URL.createObjectURL(new Blob([buildICS(date)], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "hen-toi-16-12.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
