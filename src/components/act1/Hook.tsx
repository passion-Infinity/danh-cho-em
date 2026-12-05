"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";
import { useMusic } from "@/hooks/useMusic";
import Button from "@/components/ui/Button";
import Stage from "@/components/ui/Stage";

/** Where the "Để sau" button runs off to on each attempt (px from its resting spot). */
const SPOTS = [
  { x: 62, y: -4 },
  { x: -62, y: 6 },
];

/**
 * Step 1, the playful hook: a quiet little card that gives nothing away.
 * The "Để sau" button slips away twice (hover, tap, or keyboard), then vanishes.
 */
export default function Hook({ onListen, onDodge }: { onListen: () => void; onDodge: (n: number) => void }) {
  const reduce = useReducedMotion();
  const { start } = useMusic();
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  const lastAt = useRef(0);
  const c = copy.hook;

  const dodge = () => {
    const now = Date.now();
    if (gone || n >= SPOTS.length || now - lastAt.current < 350) return;
    lastAt.current = now;
    const next = n + 1;
    setN(next);
    onDodge(next);
    if (next >= SPOTS.length) window.setTimeout(() => setGone(true), 1100);
  };

  const spot = n === 0 ? { x: 0, y: 0 } : SPOTS[n - 1];
  const tease = n === 0 ? "" : gone ? c.gone : c.teases[n - 1];

  return (
    <Stage label="Mở đầu">
      <motion.div
        initial={{ opacity: 0, scale: reduce ? 1 : 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-7 grid h-24 w-24 place-items-center"
        aria-hidden
      >
        {!reduce && <span className="absolute inset-0 animate-ping rounded-full bg-gold-400/15 [animation-duration:3s]" />}
        <span className="absolute inset-0 rounded-full border border-gold-400/40 bg-gradient-to-b from-white/10 to-white/[0.02] shadow-glow backdrop-blur-md" />
        <span className="absolute -inset-3 rounded-full border border-gold-400/15" />
        <motion.span className="relative text-[2.6rem] drop-shadow-[0_0_14px_rgba(246,221,165,0.7)]" animate={reduce ? {} : { scale: [1, 1.12, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>💌</motion.span>
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[11px] font-semibold uppercase tracking-[0.34em] text-caramel">
        {c.kicker}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 0.7, duration: 0.9 }}
        className="gold-text mt-3 font-script text-[3.6rem] leading-none"
      >
        {c.call}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.9 }}
        className="mx-auto mt-4 max-w-[17rem] [text-wrap:balance] font-display text-[1.45rem] italic leading-snug text-mocha"
      >
        {c.line}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="mt-9 flex w-full flex-col items-center"
      >
        <div className="relative">
          {!reduce && <span aria-hidden className="absolute -inset-1 animate-ping rounded-full bg-gold-400/25 [animation-duration:2.4s]" />}
          <Button
            onClick={() => {
              void start();
              onListen();
            }}
            className="relative min-w-[11rem]"
          >
            {c.yes}
          </Button>
        </div>

        <div className="relative mt-3 h-12 w-full" aria-live="polite">
          <AnimatePresence>
            {!gone && (
              <motion.button
                type="button"
                key="later"
                exit={{ opacity: 0, scale: 0.6 }}
                animate={{ x: spot.x, y: spot.y }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                onPointerEnter={(e) => e.pointerType === "mouse" && dodge()}
                onPointerDown={dodge}
                onClick={(e) => e.detail === 0 && dodge()}
                className="absolute left-1/2 top-0 -ml-[5rem] min-h-[44px] w-40 whitespace-nowrap rounded-full px-4 text-sm text-muted underline-offset-4 hover:underline"
              >
                {c.later}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        <p className="min-h-[2.5rem] text-[13px] leading-snug text-gold-300" role="status">
          {tease}
        </p>
      </motion.div>
      <p className="mt-2 text-xs text-muted">{c.musicHint}</p>
    </Stage>
  );
}
