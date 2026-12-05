"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { copy } from "@/config/copy";
import { MEMORIES } from "@/plan/options";
import type { Plan } from "@/plan/state";
import { music } from "@/lib/music";
import Button from "@/components/ui/Button";
import Polaroid from "@/components/ui/Polaroid";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

/** Chương 2: bốn tấm polaroid, xem từng tấm một cho khỏi phải cuộn dài. */
export default function Moments({ plan, onPlan, onNext, editing }: { plan: Plan; onPlan: (p: Partial<Plan>) => void; onNext: () => void; editing: boolean }) {
  const reduce = useReducedMotion();
  const c = copy.moments;
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState<string[]>([]);
  const m = MEMORIES[i];
  const left = MEMORIES.filter((k) => !plan.viewed.includes(k.id)).length;
  const allSeen = left === 0;
  const go = (n: number) => {
    setDir(n > i ? 1 : -1);
    setI(n);
  };
  const flip = () => {
    music.sparkle();
    setOpen((o) => (o.includes(m.id) ? o.filter((v) => v !== m.id) : [...o, m.id]));
    // đã xem rồi thì không bao giờ bị tính là chưa xem
    if (!plan.viewed.includes(m.id)) onPlan({ viewed: [...plan.viewed, m.id] });
  };
  const x = reduce ? 0 : 50;
  return (
    <Stage label="Những điều nhỏ" top>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mx-auto mt-1.5 max-w-xs text-[14px] text-muted">{c.sub}</p>

      <div className="mt-4 w-full">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={m.id}
            custom={dir}
            initial={{ opacity: 0, x: dir * x }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * x }}
            transition={{ duration: 0.3 }}
          >
            <Polaroid
              photoName={m.photo}
              position={m.position}
              kicker={m.kicker}
              caption={m.caption}
              back={m.back}
              hint={c.flipHint}
              flipped={open.includes(m.id)}
              onFlip={flip}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <button type="button" aria-label={c.prev} disabled={i === 0} onClick={() => go(i - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-milk/50 bg-paper/60 text-gold-300 disabled:opacity-30">
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <div className="flex gap-2" role="tablist" aria-label={c.count(i + 1, MEMORIES.length)}>
          {MEMORIES.map((k, n) => (
            <button
              key={k.id}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={c.count(n + 1, MEMORIES.length)}
              onClick={() => go(n)}
              className={`h-2.5 rounded-full transition-all ${n === i ? "w-6 bg-gold-400" : plan.viewed.includes(k.id) ? "w-2.5 bg-gold-500/70" : "w-2.5 bg-milk/50"}`}
            />
          ))}
        </div>
        <button type="button" aria-label={c.next} disabled={i === MEMORIES.length - 1} onClick={() => go(i + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-milk/50 bg-paper/60 text-gold-300 disabled:opacity-30">
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <Button className="mt-4" onClick={onNext} disabled={!allSeen}>
        {allSeen ? (editing ? "Xong, về buổi hẹn" : c.done) : c.left(left)} <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </Stage>
  );
}
