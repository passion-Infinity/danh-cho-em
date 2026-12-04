"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { todayInTimezone, formatLong, type ISODate } from "@/lib/date";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";
import ChibiCouple from "@/components/ui/Chibi";
import Calendar from "./Calendar";

export type RsvpResult = { dodges: number; firstReach?: "no" | "maybe"; date: ISODate; dateChoice: "suggested" | "custom" };
type Id = "no" | "maybe";
type Pos = { x: number; y: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export default function Rsvp({ onAccept, onDodge }: { onAccept: (r: RsvpResult) => void; onDodge?: (n: number, first: Id) => void }) {
  const reduce = useReducedMotion();
  const [dodges, setDodges] = useState(0);
  const [first, setFirst] = useState<Id | undefined>();
  const [pos, setPos] = useState<Record<Id, Pos>>({ no: { x: 4, y: 74 }, maybe: { x: 56, y: 74 } });
  const [line, setLine] = useState("");
  const [busy, setBusy] = useState(false);
  const [alt, setAlt] = useState<ISODate>(siteConfig.inviteDate);
  const c = copy.rsvp;
  const max = siteConfig.maxDodges;
  const cornered = dodges >= max;
  const today = todayInTimezone(siteConfig.timezone);

  const dodge = (id: Id) => {
    if (cornered) return;
    const n = dodges + 1;
    const f = first ?? id;
    setFirst(f);
    setDodges(n);
    setLine(c.dodge[Math.min(n - 1, c.dodge.length - 1)]);
    setPos((p) => {
      let x = p[id].x;
      for (let i = 0; i < 8 && Math.abs(x - p[id].x) < 22; i++) x = rand(2, 60);
      return { ...p, [id]: { x, y: rand(52, 82) } };
    });
    try {
      navigator.vibrate?.(15);
    } catch {
      /* ignore */
    }
    onDodge?.(n, f);
  };

  const accept = (date: ISODate, dateChoice: "suggested" | "custom") =>
    onAccept({ dodges, firstReach: first, date, dateChoice });

  const grow = 1 + Math.min(dodges, max) * 0.09;

  return (
    <Stage label="Lời mời">
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mt-3 text-[15px] text-muted">{c.sub}</p>

      {busy ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 w-full">
          <p className="mb-3 font-display text-xl text-gold-300">{c.busyTitle}</p>
          <Calendar value={alt} suggested={siteConfig.inviteDate} min={today} max={siteConfig.datePickerMaxDate} onChange={setAlt} />
          <p className="mt-3 text-sm text-muted">{formatLong(alt)}</p>
          <div className="mt-4 flex flex-col items-center gap-3">
            <Button onClick={() => accept(alt, alt === siteConfig.inviteDate ? "suggested" : "custom")}>{c.busyOk}</Button>
            <p className="text-xs text-muted">{c.busyReply}</p>
            <button type="button" onClick={() => setBusy(false)} className="text-xs text-muted underline underline-offset-4">Quay lại</button>
          </div>
        </motion.div>
      ) : (
        <>
          <ChibiCouple className="mt-5 w-48" him={cornered ? "happy" : dodges >= 2 ? "plead" : "happy"} her={dodges >= 2 ? "wink" : "happy"} />
          <p className="mt-1 min-h-[2.75rem] max-w-xs text-sm text-gold-300" role="status" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span key={cornered ? "c" : line} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="block">
                {cornered ? c.cornered : line}
              </motion.span>
            </AnimatePresence>
          </p>
          <div className="relative mt-1 h-[19rem] w-full" data-testid="rsvp-arena">
            <div className="absolute inset-x-0 top-0 flex h-[48%] items-center justify-center">
              <span
                aria-hidden
                className="pointer-events-none absolute rounded-full"
                style={{
                  width: 220 + dodges * 24,
                  height: 120 + dodges * 16,
                  background: `radial-gradient(closest-side, rgba(233,194,127,${Math.min(0.6, 0.22 + dodges * 0.06)}), rgba(233,194,127,0))`,
                }}
              />
              <motion.button
                type="button"
                data-testid="yes"
                onClick={() => accept(siteConfig.inviteDate, "suggested")}
                animate={{ scale: grow }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
                whileTap={{ scale: grow * 0.96 }}
                className="min-h-[52px] rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-8 text-[16px] font-bold text-night-900"
              >
                {c.yes}
              </motion.button>
            </div>
            {!cornered &&
              (["no", "maybe"] as const).map((id) => (
                <motion.button
                  key={id}
                  type="button"
                  data-testid={id}
                  tabIndex={0}
                  animate={{ left: `${pos[id].x}%`, top: `${pos[id].y}%` }}
                  transition={reduce ? { duration: 0.01 } : { type: "spring", stiffness: 420, damping: 22 }}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    dodge(id);
                  }}
                  onPointerEnter={(e) => e.pointerType === "mouse" && dodge(id)}
                  onClick={(e) => e.detail === 0 && dodge(id)}
                  className="no-touch-scroll absolute min-h-[44px] -translate-y-1/2 whitespace-nowrap rounded-full border border-milk/50 bg-paper/70 px-5 text-sm text-muted backdrop-blur"
                >
                  {id === "no" ? c.no : c.maybe}
                </motion.button>
              ))}
          </div>

          <button type="button" onClick={() => setBusy(true)} className="mt-2 text-xs text-muted underline underline-offset-4">
            {c.busy}
          </button>
        </>
      )}
    </Stage>
  );
}
