"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "../ui/Button";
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

  const toggle = (id: string) => {
    if (id === surprise) return onChange(value.includes(id) ? [] : [id]);
    const without = value.filter((v) => v !== surprise);
    onChange(without.includes(id) ? without.filter((v) => v !== id) : [...without, id]);
  };

  const ready = value.length > 0;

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
          <div aria-live="polite" className="min-h-[3.5rem] text-center">
            {ready ? (
              <motion.p
                key="wish"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-xl italic text-caramel"
              >
                {c.wish}
              </motion.p>
            ) : (
              <p className="text-sm text-muted">{c.empty}</p>
            )}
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.05, duration: 0.5 }}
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
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl transition-colors ${
                    selected ? "bg-paper" : "bg-champagne/70"
                  }`}
                  aria-hidden
                >
                  {food.emoji}
                </span>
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
