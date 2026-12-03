"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Armchair, Flame, Heart, Mountain, PartyPopper, type LucideIcon } from "lucide-react";
import { siteConfig, type AtmosphereOption } from "@/config/site";
import Button from "../ui/Button";
import EmojiBurst from "../ui/EmojiBurst";
import StepFrame from "../ui/StepFrame";

const ICONS: Record<AtmosphereOption["icon"], LucideIcon> = {
  coffee: Armchair,
  candle: Flame,
  party: PartyPopper,
  view: Mountain,
  heart: Heart,
};

type Props = {
  value: string;
  onChange: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
  stepInfo: { step: number; total: number };
};

export default function AtmosphereStep({ value, onChange, onNext, onBack, stepInfo }: Props) {
  const c = siteConfig.copy.atmosphere;
  const reduce = useReducedMotion();
  const [burst, setBurst] = useState(0);
  const picked = siteConfig.atmospheres.find((a) => a.id === value);
  return (
    <StepFrame
      step={stepInfo.step}
      total={stepInfo.total}
      title={c.headline}
      subtitle={c.sub}
      onBack={onBack}
      footer={
        <>
          <Button onClick={onNext} disabled={!value}>
            Next →
          </Button>
          <div aria-live="polite" className="min-h-[6rem] w-full max-w-md text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              {picked ? (
                <motion.div
                  key={picked.id}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="rounded-3xl border border-milk/70 bg-paper/90 px-5 py-4 shadow-soft"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-caramel">{c.driverSays}</p>
                  <p className="mt-1.5 font-display text-xl italic leading-snug text-mocha">
                    {picked.emoji} {picked.reaction}
                  </p>
                </motion.div>
              ) : (
                <motion.p key="empty" exit={{ opacity: 0, transition: { duration: 0.1 } }} className="text-sm text-muted">
                  {c.empty}
                </motion.p>
              )}
            </AnimatePresence>
            {picked && <p className="mt-2 text-xs text-muted/80">{c.hint}</p>}
          </div>
        </>
      }
    >
      <div role="radiogroup" aria-label={c.headline} className="mx-auto flex max-w-lg flex-col gap-3">
        {siteConfig.atmospheres.map((a, i) => {
          const Icon = ICONS[a.icon];
          const selected = value === a.id;
          return (
            <motion.button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => {
                if (!selected) setBurst((n) => n + 1);
                onChange(a.id);
              }}
              initial={reduce ? false : { opacity: 0, x: i % 2 ? 60 : -60, rotate: i % 2 ? 2 : -2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.25 + i * 0.09 }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.985 }}
              className={`flex min-h-[64px] items-center gap-4 rounded-2xl border px-5 py-3 text-left transition-colors ${
                selected
                  ? "border-caramel bg-champagne shadow-lift"
                  : "border-milk/70 bg-paper/80 shadow-soft hover:border-caramel/60"
              }`}
            >
              <span
                className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  selected ? "bg-caramel text-cream" : "bg-champagne text-caramel"
                } transition-colors`}
              >
                <motion.span
                  animate={selected && !reduce ? { rotate: [0, -18, 18, 0], scale: [1, 1.3, 1] } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.55 }}
                  className="flex"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </motion.span>
                {selected && <EmojiBurst emoji={a.emoji} burstKey={burst} />}
              </span>
              <span className="flex-1 font-display text-xl leading-snug">{a.label}</span>
              <span
                aria-hidden
                className={`h-5 w-5 shrink-0 rounded-full border-2 transition ${
                  selected ? "border-caramel bg-caramel shadow-[inset_0_0_0_3px_#E9D6BD]" : "border-milk"
                }`}
              />
            </motion.button>
          );
        })}
      </div>
    </StepFrame>
  );
}
