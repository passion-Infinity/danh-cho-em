"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";
import { useMusic } from "@/hooks/useMusic";
import Button from "@/components/ui/Button";
import Stage from "@/components/ui/Stage";

/** Where the "Để sau" button runs off to on each attempt (px from its resting spot). */
const SPOTS = [
  { x: 92, y: -4 },
  { x: -92, y: 6 },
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
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.9 }}
        className="card-surface w-full rounded-3xl px-6 py-9 shadow-lift"
      >
        <p className="font-display text-[1.65rem] font-medium italic leading-snug text-mocha">{c.line}</p>

        <div className="mt-8 flex flex-col items-center">
          <Button
            onClick={() => {
              void start();
              onListen();
            }}
            className="min-w-[10rem]"
          >
            {c.yes}
          </Button>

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
                  className="absolute left-1/2 top-0 -ml-[3rem] min-h-[44px] w-24 rounded-full px-4 text-sm text-muted underline-offset-4 hover:underline"
                >
                  {c.later}
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          <p className="min-h-[2.5rem] text-[13px] leading-snug text-gold-300" role="status">
            {tease}
          </p>
        </div>
      </motion.div>
      <p className="mt-6 text-xs text-muted">{c.musicHint}</p>
    </Stage>
  );
}
