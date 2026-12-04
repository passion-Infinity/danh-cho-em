/**
 * Date helpers. All dates in this app are plain "YYYY-MM-DD" strings so they
 * never shift because of the visitor's own timezone.
 */

export type ISODate = string;

const pad = (n: number) => String(n).padStart(2, "0");

export function toISO(y: number, m: number, d: number): ISODate {
  return `${y}-${pad(m)}-${pad(d)}`;
}

export function parseISO(iso: ISODate): { y: number; m: number; d: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
}

export function isValidISO(value: unknown): value is ISODate {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const { y, m, d } = parseISO(value);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Today's calendar date in the given IANA timezone. */
export function todayInTimezone(timeZone: string, now: Date = new Date()): ISODate {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
    return toISO(get("year"), get("month"), get("day"));
  } catch {
    // Unknown timezone / very old browser: fall back to the visitor's local date.
    return toISO(now.getFullYear(), now.getMonth() + 1, now.getDate());
  }
}

/** 0 = Sunday … 6 = Saturday */
export function weekdayIndex(iso: ISODate): number {
  const { y, m, d } = parseISO(iso);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function daysInMonth(y: number, m: number): number {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

function fmt(iso: ISODate, options: Intl.DateTimeFormatOptions): string {
  const { y, m, d } = parseISO(iso);
  return new Intl.DateTimeFormat("vi-VN", { ...options, timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

export const formatWeekday = (iso: ISODate) => fmt(iso, { weekday: "long" });
export const formatDayMonthYear = (iso: ISODate) =>
  fmt(iso, { day: "numeric", month: "long", year: "numeric" });
export const formatLong = (iso: ISODate) =>
  fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const formatMonthYear = (iso: ISODate) => fmt(iso, { month: "long", year: "numeric" });
export const formatDayNumber = (iso: ISODate) => String(parseISO(iso).d);
export const formatMonthName = (iso: ISODate) => fmt(iso, { month: "long" });
