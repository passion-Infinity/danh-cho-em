"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";
import { displayName } from "@/config/site";
import { music } from "@/lib/music";
import { birthdayPhase } from "@/lib/phase";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";
import InviteCard from "./InviteCard";

type Phase = "envelope" | "card";
type How = "swipe" | "tap";

/** Envelope that opens, then a two-fold invitation card. */
export default function Ritual({ onBlown, onDone }: { onBlown: (how: How) => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { phase: day } = birthdayPhase();
  const [phase, setPhase] = useState<Phase>("envelope");
  const [envOpen, setEnvOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const [flash, setFlash] = useState(false);
  const startY = useRef<number | null>(null);
  const busy = useRef(false);
  const how = useRef<How>("tap");
  const c = copy.ritual;
  const t = reduce ? 0.01 : 1;

  const openEnvelope = (h: How) => {
    if (busy.current) return;
    busy.current = true;
    how.current = h;
    setEnvOpen(true);
    try {
      navigator.vibrate?.([20, 30, 40]);
    } catch {
      /* ignore */
    }
    window.setTimeout(() => setPhase("card"), reduce ? 200 : 1500);
  };

  const openCard = () => {
    if (cardOpen) return;
    setCardOpen(true);
    setFlash(true);
    setBurst((b) => b + 1);
    music.setMode("festive");
    void music.start();
    try {
      navigator.vibrate?.([40, 30, 40, 30, 90]);
    } catch {
      /* ignore */
    }
    onBlown(how.current);
    window.setTimeout(() => setFlash(false), 700);
  };

  return (
    <Stage label="Thiệp mời">
      <Celebration trigger={burst} />
      <AnimatePresence mode="wait">
        {phase === "envelope" ? (
          <motion.div key="env" exit={{ opacity: 0, scale: 0.96 }} className="flex w-full flex-col items-center">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Title>{c.envTitle}</Title>
            <p className="mx-auto mt-3 max-w-xs text-[15px] text-muted">{c.envSub}</p>

            <div
              data-testid="flame-zone"
              className="no-touch-scroll relative mt-10 h-[13rem] w-[min(86vw,320px)]"
              style={{ perspective: 1000 }}
              onPointerDown={(e) => (startY.current = e.clientY)}
              onPointerMove={(e) => {
                if (startY.current !== null && startY.current - e.clientY > 50) {
                  startY.current = null;
                  openEnvelope("swipe");
                }
              }}
              onPointerUp={() => (startY.current = null)}
              onPointerCancel={() => (startY.current = null)}
            >
              {/* envelope back */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#e8d5ab] to-[#cdb283] shadow-lift" />
              {/* card sliding out */}
              <motion.div
                initial={false}
                animate={envOpen ? { y: -86 } : { y: 0 }}
                transition={{ duration: 0.9 * t, delay: envOpen ? 0.45 * t : 0, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-5 top-4 flex h-[10.5rem] flex-col items-center justify-center rounded-md border border-gold-500/60 bg-[#f7efe0] text-night-900"
              >
                <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#8a6a3a]">{c.coverKicker}</span>
                <span className="mt-1 font-display text-2xl italic text-[#8a4a5a]">♡</span>
              </motion.div>
              {/* front pockets */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-[#f2e3c2] to-[#d9c394]" style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }} />
                <div className="absolute inset-0 bg-[#ead8b0]" style={{ clipPath: "polygon(0 100%, 0 0, 50% 58%, 100% 0, 100% 100%)", opacity: 0.0 }} />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#cdb283] to-transparent opacity-60" />
              </div>
              {/* top flap */}
              <motion.div
                initial={false}
                animate={envOpen ? { rotateX: 180, opacity: [1, 1, 0] } : { rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.8 * t, ease: "easeInOut", opacity: { duration: 0.8 * t, times: [0, 0.6, 1] } }}
                className="absolute inset-x-0 top-0 h-[58%]"
                style={{ transformOrigin: "top center", transformStyle: "preserve-3d", zIndex: envOpen ? 0 : 5 }}
              >
                <div className="absolute inset-0 rounded-t-xl bg-gradient-to-b from-[#f8ecd0] to-[#dcc698]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", backfaceVisibility: "hidden" }} />
                <div className="absolute inset-0 bg-[#cdb283]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", backfaceVisibility: "hidden", transform: "rotateX(180deg)" }} />
              </motion.div>
              {/* wax seal */}
              <motion.button
                type="button"
                onClick={() => openEnvelope("tap")}
                aria-label={c.sealLabel}
                animate={envOpen ? { scale: 0, opacity: 0 } : reduce ? {} : { scale: [1, 1.08, 1] }}
                transition={envOpen ? { duration: 0.3 } : { duration: 1.8, repeat: Infinity }}
                className="absolute left-1/2 top-[58%] z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-2xl text-[#ffe9ec] shadow-lift"
                style={{ background: "radial-gradient(circle at 35% 30%, #e0526f, #8c1f3d)" }}
              >
                <span aria-hidden>♡</span>
              </motion.button>
            </div>
            <p className="mt-8 text-xs text-muted">{c.envHint}</p>
          </motion.div>
        ) : (
          <motion.div key="card" initial={{ opacity: 0, y: 30, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 120, damping: 16 }} className="flex w-full flex-col items-center">
            <InviteCard open={cardOpen} onOpen={openCard}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8a6a3a]">{c.cardLabel}</p>
              <h1 className="mt-3 font-script text-[2.3rem] font-semibold leading-tight text-[#7a2a4a]">{c.outTitle[day]}</h1>
              <div className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-gold-600 to-transparent" aria-hidden />
              <div className="space-y-3.5 text-left font-display text-[1.1rem] leading-[1.55] text-[#3a2a2f]">
                {c.message[day].map((line, i) => (
                  <motion.p key={line} initial={{ opacity: 0, y: 8 }} animate={cardOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }} transition={{ delay: cardOpen ? 1.1 + i * 1.1 : 0 }}>
                    {line}
                  </motion.p>
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: cardOpen ? 1 : 0 }} transition={{ delay: cardOpen ? 1.1 + c.message[day].length * 1.1 : 0 }} className={cardOpen ? "" : "pointer-events-none"}>
                <p className="mt-5 text-right font-display text-base italic text-[#6a4a3a]">{c.signoff}</p>
                <p className="text-right font-script text-3xl font-semibold text-[#7a2a4a]">{displayName.sign()}</p>
                <Button className="mt-5" onClick={onDone}>{c.next}</Button>
              </motion.div>
            </InviteCard>
          </motion.div>
        )}
      </AnimatePresence>
      {cardOpen && !reduce && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className="absolute top-0 block"
              style={{
                left: `${(i * 61) % 100}%`,
                width: 10 + (i % 3) * 3,
                height: 14 + (i % 3) * 3,
                borderRadius: "70% 0 70% 70%",
                background: "linear-gradient(135deg, #ffd1de, #f283a5)",
                ["--dx" as string]: `${(i % 2 ? 1 : -1) * (30 + (i % 5) * 18)}px`,
                animation: `petal ${8 + (i % 5)}s linear ${(i * 0.7) % 6}s infinite`,
              }}
            />
          ))}
        </div>
      )}
      <AnimatePresence>
        {flash && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ background: "radial-gradient(circle at 50% 40%, #fff6dc, rgba(246,221,165,0.5) 45%, transparent 75%)" }}
          />
        )}
      </AnimatePresence>
    </Stage>
  );
}
