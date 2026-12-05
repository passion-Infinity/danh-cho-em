"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import type { Opt } from "@/plan/options";

/** Một vài đốm sáng bắn ra khi chọn. */
const SPARKS = [0, 1, 2, 3, 4].map((i) => ({ x: (i - 2) * 22, y: -52 - (i % 2) * 22, r: (i - 2) * 18 }));

/** Thẻ chọn (chọn nhiều được): kính mờ, huy hiệu emoji phát sáng theo tông màu riêng, viền vàng khi chọn. */
export default function Chip({ opt, on, onClick, i = 0 }: { opt: Opt; on: boolean; onClick: () => void; i?: number }) {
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
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, delay: reduce ? 0 : 0.05 * i }}
      whileHover={reduce ? undefined : { y: -3 }}
      whileTap={reduce ? undefined : { scale: 0.95 }}
      className="group relative flex min-h-[8.2rem] flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[1.6rem] px-2 pb-3.5 pt-4 text-center backdrop-blur-md"
      style={{
        background: on
          ? `linear-gradient(160deg, hsl(${h} 70% 55% / 0.22), rgba(255,255,255,0.05) 60%)`
          : "linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
        boxShadow: on
          ? `inset 0 0 0 1.5px #e9c27f, 0 14px 34px -14px hsl(${h} 90% 60% / 0.7)`
          : "inset 0 0 0 1px rgba(255,255,255,0.1), 0 10px 24px -16px rgba(0,0,0,0.9)",
      }}
    >
      {/* vệt sáng trên cùng */}
      <span aria-hidden className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <span aria-hidden className="pointer-events-none absolute -bottom-8 left-1/2 h-16 w-24 -translate-x-1/2 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-50" style={{ background: `hsl(${h} 90% 60%)` }} />
      <motion.span
        key={pops}
        aria-hidden
        initial={false}
        animate={on && !reduce ? { scale: [1, 1.35, 1], rotate: [0, -12, 8, 0] } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.55 }}
        className="relative grid h-[3.7rem] w-[3.7rem] place-items-center rounded-full text-[2rem] leading-none"
        style={{
          background: `radial-gradient(circle at 32% 28%, hsl(${h} 80% 68% / ${on ? 0.55 : 0.32}), hsl(${h} 60% 30% / ${on ? 0.5 : 0.28}) 70%)`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -8px hsl(${h} 90% 55% / 0.8)`,
        }}
      >
        {opt.emoji}
      </motion.span>
      <span className={`relative text-[13.5px] font-semibold leading-tight tracking-wide ${on ? "text-gold-300" : "text-mocha/90"}`}>{opt.label}</span>
      {on && (
        <motion.span initial={reduce ? false : { scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 text-night-900 shadow-glow">
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        </motion.span>
      )}
      {on && !reduce && pops > 0 && (
        <span key={`s${pops}`} aria-hidden className="pointer-events-none absolute left-1/2 top-[40%]">
          {SPARKS.map((s, k) => (
            <motion.span
              key={k}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
              animate={{ x: s.x, y: s.y, opacity: 0, scale: 1.1, rotate: s.r }}
              transition={{ duration: 0.9, ease: "easeOut", delay: k * 0.04 }}
              className="absolute -ml-2 block text-base leading-none"
            >
              {k % 2 ? "✨" : opt.emoji}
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
