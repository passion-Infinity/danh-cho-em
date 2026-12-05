"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import type { ISODate } from "@/lib/date";

const pad = (n: number) => String(n).padStart(2, "0");

/** Live countdown to the pickup evening (Vietnam time). */
export default function Countdown({ date }: { date: ISODate }) {
  const target = new Date(`${date}T${siteConfig.startTime}:00+07:00`).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return null;
  if (target <= now) return <p className="font-display text-xl italic text-gold-300">{copy.pass.started}</p>;
  const total = Math.floor((target - now) / 1000);
  const units = [
    { label: "ngày", value: Math.floor(total / 86400) },
    { label: "giờ", value: Math.floor((total % 86400) / 3600) },
    { label: "phút", value: Math.floor((total % 3600) / 60) },
    { label: "giây", value: total % 60 },
  ];
  return (
    <div role="timer" aria-label={copy.pass.countdown} className="w-full">
      <p className="mb-1.5 text-[11px] uppercase tracking-[0.25em] text-caramel">{copy.pass.countdown}</p>
      <div className="flex justify-center gap-2">
        {units.map((u) => (
          <div key={u.label} className="w-16 rounded-xl border border-gold-500/30 bg-night-900/60 py-1.5">
            <p className="font-display text-2xl font-medium leading-none tabular-nums text-gold-300">{pad(u.value)}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">{u.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
