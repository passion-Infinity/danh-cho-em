"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { parseISO } from "@/lib/date";

function Defs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dda5" />
          <stop offset="0.45" stopColor="#d9a55b" />
          <stop offset="0.7" stopColor="#fff1c9" />
          <stop offset="1" stopColor="#c8923f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Gold curl drawn in each corner. */
export function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={`pointer-events-none absolute h-9 w-9 ${className}`}>
      <path d="M3 37 V16 Q3 3 16 3 H37" fill="none" stroke="url(#foil)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 37 V20 Q9 9 20 9 H37" fill="none" stroke="url(#foil)" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
      <circle cx="3" cy="37" r="2" fill="url(#foil)" />
      <circle cx="37" cy="3" r="2" fill="url(#foil)" />
    </svg>
  );
}

/** A little gold vine with leaves and blossoms. */
export function Sprig({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const leaves = [[22, 17, -35], [38, 20, 30], [82, 20, -30], [98, 17, 35], [48, 12, -50], [72, 12, 50]];
  return (
    <svg viewBox="0 0 120 34" aria-hidden className={className} style={flip ? { transform: "scaleY(-1)" } : undefined}>
      <path d="M4 20 C28 6 48 28 60 17 C72 6 92 28 116 14" fill="none" stroke="url(#foil)" strokeWidth="1.4" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="7" ry="3" transform={`rotate(${r} ${x} ${y})`} fill="url(#foil)" opacity="0.9" />
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="60" cy="9" rx="2.6" ry="5" transform={`rotate(${a} 60 17)`} fill="#f6b6c6" opacity="0.95" />
      ))}
      <circle cx="60" cy="17" r="2.6" fill="#ffe29a" />
    </svg>
  );
}

const STARS = [
  [14, 12, 3], [84, 10, 2], [22, 30, 2], [78, 26, 3], [10, 70, 2], [90, 64, 2], [30, 88, 3], [70, 90, 2], [50, 6, 2], [6, 46, 2], [94, 44, 3],
] as const;

/**
 * A two-fold invitation card. Closed it shows an embossed cover with a foil sheen; tapping opens the
 * cover like a book and reveals `children` (the inside page).
 */
export default function InviteCard({ open, onOpen, children }: { open: boolean; onOpen: () => void; children: ReactNode }) {
  const reduce = useReducedMotion();
  const { d, m, y } = parseISO(siteConfig.inviteDate);
  const c = copy.ritual;
  const t = reduce ? 0.01 : 1;

  return (
    <div className="relative mx-auto w-[min(88vw,360px)] md:w-[min(88vw,460px)]" style={{ perspective: 1500 }}>
      <Defs />

      {/* inside page */}
      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.6 * t, delay: open ? 0.5 * t : 0 }}
        className="relative overflow-hidden rounded-3xl border border-gold-400/70 p-1.5 text-night-900 shadow-glow"
        style={{
          background:
            "radial-gradient(90% 40% at 50% 0%, #fffaf0 0%, transparent 70%), radial-gradient(70% 40% at 50% 100%, #f6dfe0 0%, transparent 75%), linear-gradient(180deg, #fbf3e2, #f1e3c6)",
        }}
        aria-hidden={!open}
      >
        {/* paper sheen sweeping across once opened */}
        {open && !reduce && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
            initial={{ x: "0%" }}
            animate={{ x: "420%" }}
            transition={{ duration: 1.6, delay: 0.7, ease: "easeInOut" }}
          />
        )}
        <div className="relative rounded-[1.25rem] border border-gold-600/50 px-5 pb-8 pt-9">
          <span className="pointer-events-none absolute inset-1.5 rounded-[1rem] border border-gold-600/20" aria-hidden />
          <Corner className="left-1.5 top-1.5" />
          <Corner className="right-1.5 top-1.5 rotate-90" />
          <Corner className="bottom-1.5 right-1.5 rotate-180" />
          <Corner className="bottom-1.5 left-1.5 -rotate-90" />
          <Sprig className="mx-auto -mt-3 mb-1 h-6 w-28" />
          {children}
          <Sprig className="mx-auto mt-5 h-6 w-28" flip />
        </div>
      </motion.div>

      {/* cover */}
      <motion.button
        type="button"
        onClick={onOpen}
        disabled={open}
        aria-label={`${c.coverKicker} ${c.coverTitle}. ${c.coverHint}`}
        initial={false}
        animate={open ? { rotateY: -172, opacity: [1, 1, 0] } : { rotateY: 0, opacity: 1 }}
        transition={{ duration: 1.1 * t, ease: [0.4, 0, 0.2, 1], opacity: { duration: 1.1 * t, times: [0, 0.75, 1] } }}
        style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
        className="absolute inset-0 block w-full rounded-3xl text-center disabled:pointer-events-none"
      >
        <span
          className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-gold-400/80 px-6 shadow-lift"
          style={{
            backfaceVisibility: "hidden",
            background:
              "radial-gradient(120% 70% at 50% 0%, #5a3068 0%, #2e1b42 45%, #150e24 100%), repeating-linear-gradient(45deg, rgba(246,221,165,0.06) 0 1px, transparent 1px 12px), repeating-linear-gradient(-45deg, rgba(246,221,165,0.06) 0 1px, transparent 1px 12px)",
            backgroundBlendMode: "normal",
          }}
        >
          {/* lattice texture */}
          <span
            aria-hidden
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(246,221,165,0.07) 0 1px, transparent 1px 14px), repeating-linear-gradient(-45deg, rgba(246,221,165,0.07) 0 1px, transparent 1px 14px)",
            }}
          />
          {/* foil sheen */}
          {!reduce && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: "linear-gradient(115deg, transparent 38%, rgba(255,241,201,0.28) 50%, transparent 62%)",
                backgroundSize: "250% 100%",
                animation: "sheen 5s ease-in-out infinite",
              }}
            />
          )}
          <span className="absolute inset-2 rounded-[1.25rem] border border-gold-400/70" aria-hidden />
          <span className="absolute inset-3.5 rounded-[1rem] border border-gold-400/25" aria-hidden />
          <Corner className="left-3 top-3" />
          <Corner className="right-3 top-3 rotate-90" />
          <Corner className="bottom-3 right-3 rotate-180" />
          <Corner className="bottom-3 left-3 -rotate-90" />
          {STARS.map(([x, yy, s], i) => (
            <span key={i} aria-hidden className="absolute animate-glow rounded-full bg-gold-300" style={{ left: `${x}%`, top: `${yy}%`, width: s, height: s, animationDelay: `${i * 0.35}s` }} />
          ))}

          <Sprig className="relative -mt-2 mb-3 h-7 w-32" />
          <span className="relative text-[10px] font-semibold uppercase tracking-[0.42em] text-gold-300">{c.coverKicker}</span>
          <span className="relative mt-4 flex h-[5rem] w-[5rem] items-center justify-center">
            <span aria-hidden className="absolute inset-[-7px] animate-spinSlow rounded-full border border-dashed border-gold-400/60" />
            <span
              className="relative flex h-full w-full flex-col items-center justify-center text-gold-300"
              style={{
                borderRadius: "47% 53% 50% 50% / 52% 47% 53% 48%",
                background: "radial-gradient(circle at 34% 28%, #c0485c 0%, #8b2635 50%, #5a1423 100%)",
                boxShadow: "inset 0 2px 3px rgba(255,255,255,0.3), inset 0 -4px 7px rgba(0,0,0,0.4), 0 6px 18px rgba(0,0,0,0.5), 0 0 26px rgba(233,194,127,0.35)",
              }}
            >
              <span aria-hidden className="absolute inset-[6px] rounded-full border border-gold-300/50" />
              <span className="relative font-display text-[1.3rem] font-semibold italic leading-none">D</span>
              <span className="relative -my-0.5 text-[0.7rem] leading-none">♡</span>
              <span className="relative font-display text-[1.3rem] font-semibold italic leading-none">H</span>
            </span>
          </span>
          <span className="gold-text relative mt-4 animate-shimmer font-script text-[3.4rem] font-semibold leading-[1.05]">{c.coverTitle}</span>
          <span className="relative mt-1 font-display text-lg italic text-mocha/90">{c.coverTo}</span>
          <span className="relative mt-4 text-xs tracking-[0.32em] text-gold-300/90">
            {String(d).padStart(2, "0")} · {String(m).padStart(2, "0")} · {y}
          </span>
          <motion.span
            className="relative mt-6 rounded-full border border-gold-400/60 bg-night-900/30 px-4 py-1.5 text-xs text-gold-300"
            animate={reduce ? {} : { opacity: [0.55, 1, 0.55], y: [0, -2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            {c.coverHint}
          </motion.span>
          <Sprig className="relative mt-3 h-7 w-32" flip />
        </span>
        <span
          className="absolute inset-0 rounded-3xl border border-gold-400/70 bg-gradient-to-b from-[#f4e8cf] to-[#e3cfa6]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          aria-hidden
        />
      </motion.button>
    </div>
  );
}
