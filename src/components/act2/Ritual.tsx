"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mic } from "lucide-react";
import { copy } from "@/config/copy";
import { useBlowDetector } from "@/hooks/useBlowDetector";
import { music } from "@/lib/music";
import { birthdayPhase } from "@/lib/phase";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";
import Cake from "./Cake";

type Phase = "wish" | "blow" | "out";
type How = "swipe" | "mic" | "tap";

export default function Ritual({ onBlown, onDone }: { onBlown: (how: How) => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("wish");
  const [lit, setLit] = useState(true);
  const [lean, setLean] = useState(0);
  const [burst, setBurst] = useState(0);
  const [flash, setFlash] = useState(false);
  const drag = useRef<{ x: number; path: number } | null>(null);
  const done = useRef(false);
  const { phase: day } = birthdayPhase();

  const blowOut = (how: How) => {
    if (done.current) return;
    done.current = true;
    setLean(0);
    setLit(false);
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
    window.setTimeout(() => setPhase("out"), reduce ? 300 : 1500);
  };
  const mic = useBlowDetector(() => blowOut("mic"));

  const down = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, path: 0 };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    d.path += Math.abs(e.clientX - d.x);
    const dx = e.clientX - d.x;
    d.x = e.clientX;
    setLean((l) => Math.max(-1, Math.min(1, l * 0.8 + dx / 24)));
    if (d.path > 70) blowOut("swipe");
  };
  const up = () => {
    drag.current = null;
    if (!done.current) setLean(0);
  };

  return (
    <Stage label="Thổi nến">
      <Celebration trigger={burst} />
      <AnimatePresence mode="wait">
        {phase !== "out" ? (
          <motion.div key="cake" exit={{ opacity: 0 }} className="flex w-full flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div key={phase} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6">
                <Eyebrow>Chương 2</Eyebrow>
                <Title>{phase === "wish" ? copy.ritual.wishTitle : copy.ritual.blowTitle}</Title>
                <p className="mx-auto mt-3 max-w-xs text-[15px] text-muted">
                  {phase === "wish" ? copy.ritual.wishSub : copy.ritual.blowSub}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="relative">
              <Cake lit={lit} lean={lean} />
              {phase === "blow" && lit && (
                <div
                  data-testid="flame-zone"
                  onPointerDown={down}
                  onPointerMove={move}
                  onPointerUp={up}
                  onPointerCancel={up}
                  className="no-touch-scroll absolute inset-x-0 top-0 h-[52%] cursor-grab"
                  aria-hidden
                />
              )}
            </div>

            {phase === "wish" ? (
              <Button className="mt-8" onClick={() => setPhase("blow")}>{copy.ritual.wishDone}</Button>
            ) : (
              <div className="mt-8 flex flex-col items-center gap-3">
                <Button
                  variant="soft"
                  onClick={() => (mic.state === "listening" ? mic.stop() : void mic.start())}
                  aria-pressed={mic.state === "listening"}
                >
                  <Mic className="h-4 w-4" aria-hidden />
                  {mic.state === "listening" ? copy.ritual.blowMicOn : copy.ritual.blowMic}
                </Button>
                {mic.state === "unavailable" && <p className="text-xs text-muted">{copy.ritual.blowMicOff}</p>}
                <button type="button" onClick={() => blowOut("tap")} className="text-xs text-muted underline underline-offset-4">
                  {copy.ritual.blowTap}
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div key="msg" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="w-full">
            <Cake lit={false} className="!w-[min(52vw,220px)]" />
            <Title className="gold-text mt-4">{copy.ritual.outTitle[day]}</Title>
            <div className="card-surface mt-6 space-y-3 p-5 text-left text-[15px] leading-relaxed">
              {copy.ritual.message[day].map((t, i) => (
                <motion.p key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 1.1 }}>
                  {t}
                </motion.p>
              ))}
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + copy.ritual.message[day].length * 1.1 }}>
              <Button className="mt-6" onClick={onDone}>{copy.ritual.next}</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {flash && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ background: "radial-gradient(circle at 50% 40%, #fff6dc, rgba(246,221,165,0.6) 45%, transparent 75%)" }}
          />
        )}
      </AnimatePresence>
    </Stage>
  );
}
