"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { parseISO } from "@/lib/date";

/** Gold curl drawn in each corner. */
function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={`absolute h-9 w-9 ${className}`}>
      <path d="M3 37 V16 Q3 3 16 3 H37" fill="none" stroke="url(#foil)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 37 V20 Q9 9 20 9 H37" fill="none" stroke="url(#foil)" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
      <circle cx="3" cy="37" r="2" fill="url(#foil)" />
      <circle cx="37" cy="3" r="2" fill="url(#foil)" />
    </svg>
  );
}

const STARS = [
  [14, 12, 3], [84, 10, 2], [22, 30, 2], [78, 26, 3], [10, 70, 2], [90, 64, 2], [30, 88, 3], [70, 90, 2],
] as const;

/**
 * A two-fold invitation card. Closed it shows an embossed cover; tapping opens the cover like a book
 * and reveals `children` (the inside page).
 */
export default function InviteCard({ open, onOpen, children }: { open: boolean; onOpen: () => void; children: ReactNode }) {
  const reduce = useReducedMotion();
  const { d, m, y } = parseISO(siteConfig.inviteDate);
  const c = copy.ritual;
  const t = reduce ? 0.01 : 1;

  return (
    <div className="relative mx-auto w-[min(88vw,360px)]" style={{ perspective: 1500 }}>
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

      {/* inside page */}
      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.6 * t, delay: open ? 0.5 * t : 0 }}
        className="relative rounded-3xl border border-gold-400/70 bg-gradient-to-b from-[#fbf3e2] via-[#f4e8cf] to-[#ead9b6] p-1.5 text-night-900 shadow-glow"
        aria-hidden={!open}
      >
        <div className="relative rounded-[1.25rem] border border-gold-600/50 px-5 py-8">
          <Corner className="left-1.5 top-1.5" />
          <Corner className="right-1.5 top-1.5 rotate-90" />
          <Corner className="bottom-1.5 right-1.5 rotate-180" />
          <Corner className="bottom-1.5 left-1.5 -rotate-90" />
          {children}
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
        {/* front face */}
        <span
          className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-gold-400/80 px-6 shadow-lift"
          style={{
            backfaceVisibility: "hidden",
            background: "radial-gradient(120% 80% at 50% 0%, #4a2a55 0%, #2a1a3c 45%, #160f24 100%)",
          }}
        >
          <span className="absolute inset-2 rounded-[1.25rem] border border-gold-400/60" aria-hidden />
          <span className="absolute inset-3.5 rounded-[1rem] border border-gold-400/25" aria-hidden />
          <Corner className="left-3 top-3" />
          <Corner className="right-3 top-3 rotate-90" />
          <Corner className="bottom-3 right-3 rotate-180" />
          <Corner className="bottom-3 left-3 -rotate-90" />
          {STARS.map(([x, yy, s], i) => (
            <span key={i} aria-hidden className="absolute rounded-full bg-gold-300 animate-glow" style={{ left: `${x}%`, top: `${yy}%`, width: s, height: s, animationDelay: `${i * 0.4}s` }} />
          ))}
          <span className="relative text-[10px] font-semibold uppercase tracking-[0.4em] text-gold-300">{c.coverKicker}</span>
          <span className="relative mt-5 flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/70" style={{ background: "radial-gradient(circle at 35% 30%, #f6dda5, #b9823d)" }}>
            <span className="font-display text-4xl italic text-[#4a1a30]">♡</span>
          </span>
          <span className="gold-text relative mt-5 animate-shimmer font-display text-[2.6rem] font-medium italic leading-none">{c.coverTitle}</span>
          <span className="relative mt-3 font-display text-lg text-mocha/90">{c.coverTo}</span>
          <span className="relative mt-5 text-xs tracking-[0.3em] text-gold-300/90">
            {String(d).padStart(2, "0")} · {String(m).padStart(2, "0")} · {y}
          </span>
          <motion.span
            className="relative mt-7 rounded-full border border-gold-400/50 px-4 py-1.5 text-xs text-gold-300"
            animate={reduce ? {} : { opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            {c.coverHint}
          </motion.span>
        </span>
        {/* back face (inside of the cover, seen while it swings open) */}
        <span
          className="absolute inset-0 rounded-3xl border border-gold-400/70 bg-gradient-to-b from-[#f4e8cf] to-[#e3cfa6]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          aria-hidden
        />
      </motion.button>
    </div>
  );
}
