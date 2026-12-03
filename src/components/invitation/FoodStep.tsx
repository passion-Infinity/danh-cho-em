"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "../ui/Button";
import EmojiBurst from "../ui/EmojiBurst";
import StepFrame from "../ui/StepFrame";

type Props = {
  value: string[];
  onChange: (next: string[]) => void;
  onNext: () => void;
  onBack: () => void;
  stepInfo: { step: number; total: number };
};

export default function FoodStep({ value, onChange, onNext, onBack, stepInfo }: Props) {
  const c = siteConfig.copy.food;
  const surprise = siteConfig.surpriseFoodId;

  const reduce = useReducedMotion();
  const [last, setLast] = useState<{ id: string; n: number } | null>(null);

  const toggle = (id: string) => {
    if (!value.includes(id)) setLast((l) => ({ id, n: (l?.n ?? 0) + 1 }));
    if (id === surprise) return onChange(value.includes(id) ? [] : [id]);
    const without = value.filter((v) => v !== surprise);
    onChange(without.includes(id) ? without.filter((v) => v !== id) : [...without, id]);
  };

  const ready = value.length > 0;
  const reaction = siteConfig.foods.find((f) => f.id === (value.includes(last?.id ?? "") ? last?.id : value[value.length - 1]));

  return (
    <StepFrame
      step={stepInfo.step}
      total={stepInfo.total}
      title={c.headline}
      subtitle={c.sub}
      onBack={onBack}
      footer={
        <>
          <Button onClick={onNext} disabled={!ready}>
            Next →
          </Button>
          <div aria-live="polite" className="min-h-[7rem] w-full max-w-md text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              {ready && reaction ? (
                <motion.div
                  key={reaction.id}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="rounded-3xl border border-milk/70 bg-paper/90 px-5 py-4 shadow-soft"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-caramel">
                    {c.driverSays}
                  </p>
                  <p className="mt-1.5 font-display text-xl italic leading-snug text-mocha">
                    {reaction.emoji} {reaction.reaction}
                  </p>
                </motion.div>
              ) : (
                <motion.p key="empty" exit={{ opacity: 0, transition: { duration: 0.1 } }} className="text-sm text-muted">
                  {c.empty}
                </motion.p>
              )}
            </AnimatePresence>
            {ready && <p className="mt-3 text-sm text-muted">{c.wish}</p>}
            {ready && <p className="mt-1 text-xs text-muted/80">{c.hint}</p>}
          </div>
        </>
      }
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4" role="group" aria-label={c.headline}>
        {siteConfig.foods.map((food, i) => {
          const selected = value.includes(food.id);
          return (
            <motion.li
              key={food.id}
              initial={reduce ? false : { opacity: 0, y: 40, scale: 0.8, rotate: i % 2 ? 5 : -5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 15, delay: 0.25 + i * 0.07 }}
            >
              <motion.button
                type="button"
                onClick={() => toggle(food.id)}
                aria-pressed={selected}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex h-full min-h-[168px] w-full flex-col items-center rounded-3xl border p-4 text-center transition-colors ${
                  selected
                    ? "border-caramel bg-champagne shadow-lift"
                    : "border-milk/70 bg-paper/80 shadow-soft hover:border-caramel/60"
                }`}
              >
                <motion.span
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl transition-colors ${
                    selected ? "bg-paper" : "bg-champagne/70"
                  }`}
                  aria-hidden
                  animate={selected && !reduce ? { rotate: [0, -14, 14, -8, 0], scale: [1, 1.25, 1] } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  whileHover={reduce ? undefined : { rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
                >
                  {food.emoji}
                </motion.span>
                {last?.id === food.id && selected && <EmojiBurst emoji={food.emoji} burstKey={last.n} />}
                <span className="mt-3 font-display text-lg font-semibold leading-tight">{food.label}</span>
                <span className="mt-1.5 text-[13px] leading-snug text-muted">{food.blurb}</span>
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ scale: selected ? 1 : 0, opacity: selected ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 24 }}
                  className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-mocha text-cream"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </motion.span>
              </motion.button>
            </motion.li>
          );
        })}
      </ul>
    </StepFrame>
  );
}
