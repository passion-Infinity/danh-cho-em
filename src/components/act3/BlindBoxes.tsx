"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { music } from "@/lib/music";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

export default function BlindBoxes({
  assigned,
  opened,
  onOpen,
  onDone,
}: {
  /** privilege ids for boxes 0..2 */
  assigned: string[];
  /** indexes already opened (order) */
  opened: number[];
  onOpen: (i: number) => void;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const [shaking, setShaking] = useState<number | null>(null);
  const [burst, setBurst] = useState(0);
  const left = 3 - opened.length;

  const open = (i: number) => {
    if (opened.includes(i) || shaking !== null) return;
    setShaking(i);
    try {
      navigator.vibrate?.([20, 30, 20]);
    } catch {
      /* ignore */
    }
    window.setTimeout(
      () => {
        setShaking(null);
        setBurst((b) => b + 1);
        music.sparkle();
        onOpen(i);
      },
      reduce ? 50 : 700,
    );
  };

  return (
    <Stage label="Hộp quà">
      <Celebration trigger={burst} fireworks={false} />
      <Eyebrow>Chương 3 · Đặc quyền</Eyebrow>
      <Title>{copy.boxes.title}</Title>
      <p className="mt-3 text-[15px] text-muted">{copy.boxes.sub}</p>

      <div className="mt-8 grid w-full grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => {
          const isOpen = opened.includes(i);
          const p = siteConfig.privileges.find((x) => x.id === assigned[i]);
          return (
            <div key={i} className="flex flex-col items-center">
              <motion.button
                type="button"
                onClick={() => open(i)}
                disabled={isOpen}
                aria-label={isOpen ? `Hộp ${i + 1}: ${p?.title}` : `Mở hộp quà số ${i + 1}`}
                animate={
                  shaking === i && !reduce
                    ? { rotate: [0, -12, 12, -10, 10, -4, 0], scale: [1, 1.08, 1.12] }
                    : isOpen
                      ? { scale: 1 }
                      : reduce
                        ? {}
                        : { y: [0, -5, 0] }
                }
                transition={shaking === i ? { duration: 0.7 } : { duration: 2.4 + i * 0.3, repeat: Infinity }}
                className="relative flex aspect-square w-full items-center justify-center rounded-2xl border border-gold-500/40 bg-gradient-to-b from-[#3a2e50] to-[#1d1727] text-4xl shadow-soft"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.span key="o" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 300, damping: 12 }}>
                      {p?.emoji}
                    </motion.span>
                  ) : (
                    <motion.span key="c" exit={{ scale: 1.6, opacity: 0 }}>🎁</motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
              <p className="mt-2 min-h-[2.5rem] text-[11px] font-semibold leading-tight text-gold-300">
                {isOpen ? p?.title : copy.boxes.tap}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 w-full space-y-3 text-left" aria-live="polite">
        {opened.map((i) => {
          const p = siteConfig.privileges.find((x) => x.id === assigned[i]);
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-surface flex gap-3 p-4">
              <span className="text-2xl" aria-hidden>{p?.emoji}</span>
              <div>
                <p className="font-display text-lg font-medium text-gold-300">{p?.title}</p>
                <p className="text-sm leading-relaxed text-muted">{p?.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {left > 0 ? (
        <p className="mt-5 text-xs text-muted">{copy.boxes.left(left)}</p>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5">
          <p className="mx-auto mb-4 max-w-xs text-sm text-muted">{copy.boxes.done}</p>
          <Button onClick={onDone}>{copy.boxes.next}</Button>
        </motion.div>
      )}
    </Stage>
  );
}
