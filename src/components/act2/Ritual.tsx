"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";
import { music } from "@/lib/music";
import { birthdayPhase } from "@/lib/phase";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";
import GiftBox from "./GiftBox";

type Phase = "wish" | "open" | "card";
type How = "swipe" | "tap";

const PULL_PX = 90;

export default function Ritual({ onBlown, onDone }: { onBlown: (how: How) => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { phase: day } = birthdayPhase();
  const [phase, setPhase] = useState<Phase>("wish");
  const [lit, setLit] = useState(true);
  const [opened, setOpened] = useState(false);
  const [pull, setPull] = useState(0);
  const [burst, setBurst] = useState(0);
  const [flash, setFlash] = useState(false);
  const drag = useRef<{ y: number } | null>(null);
  const done = useRef(false);
  const c = copy.ritual;

  const openBox = (how: How) => {
    if (done.current) return;
    done.current = true;
    setPull(0);
    setLit(false);
    setOpened(true);
    setFlash(true);
    setBurst((b) => b + 1);
    music.setMode("festive");
    void music.start();
    try {
      navigator.vibrate?.([40, 30, 40, 30, 90]);
    } catch {
      /* ignore */
    }
    onBlown(how);
    window.setTimeout(() => setFlash(false), 700);
    window.setTimeout(() => setPhase("card"), reduce ? 300 : 1900);
  };

  const down = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { y: e.clientY };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const p = Math.max(0, Math.min(1, (d.y - e.clientY) / PULL_PX));
    setPull(p);
    if (p >= 1) openBox("swipe");
  };
  const up = () => {
    drag.current = null;
    if (!done.current) setPull(0);
  };

  return (
    <Stage label="Mở hộp quà">
      <Celebration trigger={burst} />
      <AnimatePresence mode="wait">
        {phase !== "card" ? (
          <motion.div key="box" exit={{ opacity: 0, scale: 0.96 }} className="flex w-full flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div key={phase} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6">
                <Eyebrow>{c.eyebrow}</Eyebrow>
                <Title>{phase === "wish" ? c.wishTitle : c.openTitle}</Title>
                <p className="mx-auto mt-3 max-w-xs text-[15px] text-muted">{phase === "wish" ? c.wishSub : c.openSub}</p>
              </motion.div>
            </AnimatePresence>

            <div className="relative">
              <GiftBox lit={lit} pull={pull} open={opened} />
              {phase === "open" && !opened && (
                <div
                  data-testid="flame-zone"
                  onPointerDown={down}
                  onPointerMove={move}
                  onPointerUp={up}
                  onPointerCancel={up}
                  className="no-touch-scroll absolute inset-x-[12%] top-[10%] h-[48%] cursor-grab"
                  aria-hidden
                />
              )}
            </div>

            {phase === "wish" ? (
              <Button className="mt-8" onClick={() => setPhase("open")}>{c.wishDone}</Button>
            ) : (
              <div className="mt-8 flex flex-col items-center gap-3">
                <motion.span aria-hidden className="text-2xl" animate={reduce || opened ? {} : { y: [0, -8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
                  ☝️
                </motion.span>
                <button type="button" onClick={() => openBox("tap")} className="text-xs text-muted underline underline-offset-4">
                  {c.openTap}
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.article
            key="card"
            initial={{ opacity: 0, y: 40, scale: 0.92, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="w-full rounded-3xl border border-gold-400/60 bg-gradient-to-b from-[#2b2036] to-[#15101f] p-1.5 shadow-glow"
          >
            <div className="rounded-[1.3rem] border border-gold-500/40 px-5 py-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-caramel">{c.cardLabel}</p>
              <Title className="gold-text mt-3">{c.outTitle[day]}</Title>
              <div className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-gold-400 to-transparent" aria-hidden />
              <div className="space-y-3 text-left text-[15px] leading-relaxed text-mocha">
                {c.message[day].map((t, i) => (
                  <motion.p key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 1.1 }}>
                    {t}
                  </motion.p>
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + c.message[day].length * 1.1 }}>
                <Button className="mt-6" onClick={onDone}>{c.next}</Button>
              </motion.div>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {flash && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ background: "radial-gradient(circle at 50% 40%, #fff6dc, rgba(246,221,165,0.55) 45%, transparent 75%)" }}
          />
        )}
      </AnimatePresence>
    </Stage>
  );
}
