"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import type { ISODate } from "@/lib/date";

const pad = (n: number) => String(n).padStart(2, "0");

/** Counts down to the evening of the chosen date (Vietnam time). */
export default function Countdown({ date }: { date: ISODate }) {
  const target = new Date(`${date}T${siteConfig.calendar.defaultStart}:00+07:00`).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null || target <= now) return null;
  const total = Math.floor((target - now) / 1000);
  const units = [
    { label: "days", value: Math.floor(total / 86400) },
    { label: "hours", value: Math.floor((total % 86400) / 3600) },
    { label: "min", value: Math.floor((total % 3600) / 60) },
    { label: "sec", value: total % 60 },
  ];

  return (
    <div className="mt-9 w-full" role="timer" aria-label="Countdown to our date">
      <p className="font-display text-xl italic text-caramel">{siteConfig.copy.confirmation.countdown}</p>
      <div className="mt-3 flex justify-center gap-2.5">
        {units.map((u) => (
          <div key={u.label} className="w-[4.2rem] rounded-2xl bg-mocha py-3 text-cream shadow-soft">
            <p className="font-display text-3xl font-medium leading-none tabular-nums">
              {u.label === "days" ? u.value : pad(u.value)}
            </p>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-champagne/80">{u.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
