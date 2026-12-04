"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  daysInMonth,
  formatLong,
  formatMonthYear,
  parseISO,
  toISO,
  weekdayIndex,
  type ISODate,
} from "@/lib/date";

type Props = {
  value: ISODate;
  suggested: ISODate;
  min: ISODate;
  max: ISODate;
  onChange: (iso: ISODate) => void;
};

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

/** A small, touch-friendly month calendar (Monday first). */
export default function Calendar({ value, suggested, min, max, onChange }: Props) {
  const start = parseISO(value);
  const [view, setView] = useState({ y: start.y, m: start.m });

  const cells = useMemo(() => {
    const lead = (weekdayIndex(toISO(view.y, view.m, 1)) + 6) % 7; // Monday = 0
    const total = daysInMonth(view.y, view.m);
    return [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: total }, (_, i) => toISO(view.y, view.m, i + 1)),
    ];
  }, [view]);

  const monthStart = toISO(view.y, view.m, 1);
  const monthEnd = toISO(view.y, view.m, daysInMonth(view.y, view.m));
  const canPrev = monthStart > min;
  const canNext = monthEnd < max;

  const shift = (delta: number) => {
    const idx = view.y * 12 + (view.m - 1) + delta;
    setView({ y: Math.floor(idx / 12), m: (idx % 12) + 1 });
  };

  return (
    <div className="card-surface mx-auto w-full max-w-sm p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => shift(-1)}
          disabled={!canPrev}
          aria-label="Tháng trước"
          className="flex h-11 w-11 items-center justify-center rounded-full text-mocha transition hover:bg-champagne disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <p className="font-display text-xl font-medium" aria-live="polite">
          {formatMonthYear(monthStart)}
        </p>
        <button
          type="button"
          onClick={() => shift(1)}
          disabled={!canNext}
          aria-label="Tháng sau"
          className="flex h-11 w-11 items-center justify-center rounded-full text-mocha transition hover:bg-champagne disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((w) => (
          <span key={w} className="pb-1 text-[11px] font-medium uppercase tracking-wider text-muted">
            {w}
          </span>
        ))}
        {cells.map((iso, i) => {
          if (!iso) return <span key={`b${i}`} />;
          const disabled = iso < min || iso > max;
          const selected = iso === value;
          const isSuggested = iso === suggested;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onChange(iso)}
              aria-pressed={selected}
              aria-label={`${formatLong(iso)}${isSuggested ? ", ngày anh hẹn" : ""}`}
              className={`relative mx-auto flex h-11 w-11 items-center justify-center rounded-full text-[15px] transition ${
                selected
                  ? "bg-gold-400 font-semibold text-night-900 shadow-glow"
                  : disabled
                    ? "cursor-not-allowed text-milk/60"
                    : "text-mocha hover:bg-champagne"
              }`}
            >
              {parseISO(iso).d}
              {isSuggested && (
                <span
                  aria-hidden
                  className={`absolute bottom-1 h-1 w-1 rounded-full ${selected ? "bg-champagne" : "bg-caramel"}`}
                />
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-caramel" aria-hidden /> ngày anh hẹn
      </p>
    </div>
  );
}
