"use client";

import { Check } from "lucide-react";
import type { Opt } from "@/plan/options";
import { Icon } from "./PlanIcon";

/** Thẻ chọn (nhiều lựa chọn được): cùng ngôn ngữ với các thẻ kính mờ của trang chính. */
export default function Chip({ opt, on, onClick }: { opt: Opt; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex min-h-[3.4rem] items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-[15px] transition active:scale-[0.98] ${
        on
          ? "border-gold-400 bg-gold-500/15 text-gold-300 shadow-[0_0_24px_-10px_rgba(233,194,127,0.7)]"
          : "border-milk/40 bg-paper/60 text-mocha backdrop-blur hover:border-gold-500/50"
      }`}
    >
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${on ? "bg-gold-400 text-night-900" : "bg-champagne text-caramel"}`}>
        {on ? <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden /> : <Icon k={opt.icon} className="h-4 w-4" />}
      </span>
      <span className="leading-tight">{opt.label}</span>
    </button>
  );
}

export function OtherField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <input
      type="text"
      value={value}
      maxLength={120}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="field mt-3"
    />
  );
}
