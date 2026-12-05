"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { CHAPTERS, type Stage } from "@/lib/journey";

const EMOJI: Partial<Record<Stage, string>> = { moments: "📷", choices: "🍽️", surprises: "🎁", somewhere: "🌙", date: "💌" };

/** Màn chào chương: số chương lớn, vòng sáng lan ra, tự tắt sau chốc lát (chạm để bỏ qua). */
export default function ChapterIntro({ stage, onDone }: { stage: Stage; onDone: () => void }) {
  const idx = CHAPTERS.findIndex((c) => c.stage === stage);
  useEffect(() => {
    const t = window.setTimeout(onDone, 1900);
    return () => clearTimeout(t);
  }, [onDone]);
  if (idx < 0) return null;
  return (
    <motion.div
      role="presentation"
      onClick={onDone}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[70] grid place-items-center bg-night-900/95 text-center"
      style={{ background: "radial-gradient(70% 50% at 50% 45%, #2a1d3d 0%, #0a0812 75%)" }}
    >
      <div className="relative flex flex-col items-center">
        {[0, 0.5, 1].map((d) => (
          <span key={d} aria-hidden className="absolute top-[3.2rem] h-28 w-28 rounded-full border border-gold-400/50" style={{ animation: `ring-pulse 2s ease-out ${d}s infinite` }} />
        ))}
        <motion.span initial={{ scale: 0.3, rotate: -30, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 160, damping: 12 }} className="text-[3.2rem] leading-none">
          {EMOJI[stage]}
        </motion.span>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="gold-text mt-6 animate-shimmer font-display text-[5.5rem] font-semibold italic leading-none">
          {idx + 1}
        </motion.p>
        <motion.p initial={{ opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.3em" }} transition={{ delay: 0.5, duration: 0.9 }} className="mt-4 text-[11px] font-semibold uppercase text-caramel">
          Chương {idx + 1}
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-2 font-display text-[1.7rem] italic text-mocha">
          {CHAPTERS[idx].name}
        </motion.p>
      </div>
    </motion.div>
  );
}
