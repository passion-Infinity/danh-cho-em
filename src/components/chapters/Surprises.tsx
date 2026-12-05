"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { copy } from "@/config/copy";
import { SCRATCH } from "@/plan/options";
import type { Plan } from "@/plan/state";
import { music } from "@/lib/music";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import ScratchCard from "@/components/ui/ScratchCard";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

/** Chương 4: hộp quà nhỏ và ba thẻ cào (mở lại lúc nào cũng được). */
export default function Surprises({ plan, onPlan, onNext, editing }: { plan: Plan; onPlan: (p: Partial<Plan> | ((x: Plan) => Partial<Plan>)) => void; onNext: () => void; editing: boolean }) {
  const reduce = useReducedMotion();
  const c = copy.surprises;
  const open = plan.boxOpen;
  const [burst, setBurst] = useState(0);
  return (
    <Stage label="Bất ngờ nhỏ" top>
      <Celebration trigger={burst} />
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mx-auto mt-1.5 max-w-xs text-[14px] text-muted">{open ? c.subOpen : c.subClosed}</p>

      <div className={`relative mx-auto transition-all duration-500 ${open ? "mb-0 mt-0 h-[5.6rem] w-[5.6rem]" : "mb-6 mt-8 h-44 w-44"}`}>
        <div className={`absolute left-0 top-0 h-44 w-44 origin-top-left transition-transform duration-500 ${open ? "scale-[0.5]" : "scale-100"}`}>
        {open && !reduce && (
          <span aria-hidden className="pointer-events-none absolute -inset-10 -z-10 animate-spinSlow rounded-full opacity-40" style={{ background: "conic-gradient(from 0deg, transparent 0 20deg, rgba(246,221,165,0.55) 30deg, transparent 50deg 110deg, rgba(246,182,198,0.5) 125deg, transparent 145deg 215deg, rgba(246,221,165,0.55) 230deg, transparent 250deg 300deg, rgba(246,182,198,0.5) 315deg, transparent 335deg)", maskImage: "radial-gradient(circle, black 30%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 70%)" }} />
        )}
        <motion.button
          type="button"
          aria-label={open ? "Hộp quà đã mở" : "Mở hộp quà"}
          disabled={open}
          onClick={() => {
            music.sparkle();
            setBurst((b) => b + 1);
            onPlan({ boxOpen: true });
          }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          animate={open || reduce ? { rotate: 0 } : { rotate: [0, -5, 5, -4, 4, 0] }}
          transition={open || reduce ? { duration: 0 } : { duration: 0.8, repeat: Infinity, repeatDelay: 2 }}
          className="relative block h-full w-full"
        >
          <span className="absolute inset-x-6 bottom-0 h-24 rounded-b-md bg-gradient-to-b from-[#a8324f] to-[#7a2a4a] shadow-lift" />
          <span className="absolute bottom-0 left-1/2 h-24 w-5 -translate-x-1/2 bg-gradient-to-b from-gold-300 to-gold-500" />
          <motion.span
            animate={open ? { y: -34, rotate: -9, x: -14 } : { y: 0, rotate: 0, x: 0 }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 12 }}
            className="absolute inset-x-3 top-[3.4rem] block h-10 rounded-md bg-gradient-to-b from-[#c04062] to-[#8c1f3d]"
          >
            <span className="absolute left-1/2 top-0 h-full w-5 -translate-x-1/2 bg-gradient-to-b from-gold-300 to-gold-500" />
            <span className="absolute -top-5 left-1/2 h-6 w-12 -translate-x-[110%] rounded-full border-4 border-gold-400" />
            <span className="absolute -top-5 left-1/2 h-6 w-12 translate-x-[10%] rounded-full border-4 border-gold-400" />
          </motion.span>
          {open && (
            <motion.span initial={reduce ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 text-gold-300">
              <Sparkles className="h-7 w-7" aria-hidden />
            </motion.span>
          )}
          {!open && <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gold-500/10 blur-2xl" />}
        </motion.button>
        </div>
      </div>

      {open && (
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full space-y-2">
          {SCRATCH.map((s) => (
            <ScratchCard
              key={s.id}
              kicker={s.kicker}
              text={s.text}
              special={"special" in s}
              fast={c.fast}
              revealed={plan.revealed.includes(s.id)}
              onReveal={() => {
                setBurst((b) => b + 1);
                onPlan((x) => (x.revealed.includes(s.id) ? {} : { revealed: [...x.revealed, s.id] }));
              }}
            />
          ))}
        </motion.div>
      )}
      <Button className="mt-3" onClick={onNext}>
        {editing ? "Xong, về buổi hẹn" : c.next} <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </Stage>
  );
}
