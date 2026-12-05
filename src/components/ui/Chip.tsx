"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import type { Opt } from "@/plan/options";

/** Một vài đốm sáng bắn ra khi chọn. */
const SPARKS = [0, 1, 2, 3, 4].map((i) => ({ x: (i - 2) * 22, y: -52 - (i % 2) * 22, r: (i - 2) * 18 }));

/** Thẻ chọn (chọn nhiều được): hình minh họa lớn, tông màu riêng, hiệu ứng khi chạm. */
export default function Chip({ opt, on, onClick }: { opt: Opt; on: boolean; onClick: () => void }) {
  const reduce = useReducedMotion();
  const [pops, setPops] = useState(0);
  const h = opt.hue;
  return (
    <motion.button
      type="button"
      aria-pressed={on}
      aria-label={opt.label}
      onClick={() => {
        if (!on) {
          setPops((n) => n + 1);
          try { navigator.vibrate?.(12); } catch { /* ignore */ }
        }
        onClick();
      }}
      whileTap={reduce ? undefined : { scale: 0.93 }}
      animate={reduce ? undefined : { scale: on ? 1.03 : 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      className="relative flex min-h-[7.4rem] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-3xl border px-2 py-3 text-center"
      style={{
        background: on
          ? `linear-gradient(150deg, hsl(${h} 62% 36%), hsl(${h} 58% 18%))`
          : `linear-gradient(150deg, hsl(${h} 38% 22% / 0.85), hsl(${h} 32% 12% / 0.9))`,
        borderColor: on ? "#e9c27f" : `hsl(${h} 45% 45% / 0.45)`,
        boxShadow: on ? `0 0 0 1px #e9c27f, 0 12px 30px -10px hsl(${h} 80% 55% / 0.65)` : "0 8px 20px -14px rgba(0,0,0,0.8)",
      }}
    >
      <span aria-hidden className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full opacity-40 blur-xl" style={{ background: `hsl(${h} 90% 60%)` }} />
      <motion.span
        key={pops}
        aria-hidden
        initial={false}
        animate={on && !reduce ? { scale: [1, 1.5, 1], rotate: [0, -14, 10, 0] } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.55 }}
        className="relative text-[2.5rem] leading-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
      >
        {opt.emoji}
      </motion.span>
      <span className={`relative text-[14px] font-semibold leading-tight ${on ? "text-gold-300" : "text-mocha"}`}>{opt.label}</span>
      {on && (
        <motion.span initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-night-900">
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        </motion.span>
      )}
      {on && !reduce && pops > 0 && (
        <span key={`s${pops}`} aria-hidden className="pointer-events-none absolute left-1/2 top-[42%]">
          {SPARKS.map((s, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
              animate={{ x: s.x, y: s.y, opacity: 0, scale: 1.1, rotate: s.r }}
              transition={{ duration: 0.9, ease: "easeOut", delay: i * 0.04 }}
              className="absolute -ml-2 block text-base leading-none"
            >
              {i % 2 ? "✨" : opt.emoji}
            </motion.span>
          ))}
        </span>
      )}
    </motion.button>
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
