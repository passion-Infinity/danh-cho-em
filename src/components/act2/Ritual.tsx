"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";
import { displayName } from "@/config/site";
import { music } from "@/lib/music";
import { birthdayPhase } from "@/lib/phase";
import Button from "@/components/ui/Button";
import GoldDust from "@/components/ui/GoldDust";
import Stage from "@/components/ui/Stage";
import Envelope from "./Envelope";

/** Chặng 1 + 2: the sealed envelope, then the letter. */
export default function Ritual({ onOpened, onDone }: { onOpened: () => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { phase: day } = birthdayPhase();
  const [open, setOpen] = useState(false);
  const [letter, setLetter] = useState(false);
  const [ready, setReady] = useState(false);
  const busy = useRef(false);
  const c = copy.ritual;
  const lines = c.message[day];
  const step = reduce ? 0.05 : 1.05;

  const openSeal = () => {
    if (busy.current) return;
    busy.current = true;
    setOpen(true);
    music.setMode("festive");
    void music.start();
    try {
      navigator.vibrate?.(30);
    } catch {
      /* ignore */
    }
    onOpened();
    window.setTimeout(() => setLetter(true), reduce ? 150 : 1900);
  };

  return (
    <Stage label="Lá thư">
      <AnimatePresence mode="wait">
        {!letter ? (
          <motion.div key="env" exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4 }} className="flex w-full flex-col items-center">
            <Envelope open={open} onOpen={openSeal} />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ delay: open ? 0 : 0.8, duration: 0.8 }}
              className="mt-10 text-[13px] tracking-[0.12em] text-muted"
            >
              {c.envHint}
            </motion.p>
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            initial={{ opacity: 0, y: reduce ? 0 : 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 110, damping: 18 }}
            className="paper relative w-full rounded-md border border-gold-400/50 px-6 pb-8 pt-10 text-left shadow-lift"
          >
            <span className="pointer-events-none absolute inset-2 rounded-[3px] border border-gold-400/30" aria-hidden />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9 }}
              className="font-display text-[1.9rem] font-medium italic leading-tight text-wine"
            >
              {c.greeting}
            </motion.p>
            <div className="mt-5 space-y-4 font-display text-[1.14rem] leading-[1.65] text-mocha">
              {lines.map((line, i) => (
                <motion.p key={line} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + (i + 1) * step, duration: 1 }}>
                  {line}
                </motion.p>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 + (lines.length + 1) * step, duration: 1 }}
              onAnimationComplete={() => setReady(true)}
              className="mt-6"
            >
              <p className="text-right font-display text-[1.5rem] italic text-wine">{displayName.sign()}</p>
              <div className="mt-6 flex justify-center">
                <Button onClick={onDone} disabled={!ready}>{c.next}</Button>
              </div>
            </motion.div>
          </motion.article>
        )}
      </AnimatePresence>
      {letter && <GoldDust />}
    </Stage>
  );
}
