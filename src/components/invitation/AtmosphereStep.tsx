"use client";

import { motion } from "framer-motion";
import { Armchair, Flame, Heart, Mountain, PartyPopper, type LucideIcon } from "lucide-react";
import { siteConfig, type AtmosphereOption } from "@/config/site";
import Button from "../ui/Button";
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
          {!value && (
            <p className="text-sm text-muted" aria-live="polite">
              {c.empty}
            </p>
          )}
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
              onClick={() => onChange(a.id)}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + i * 0.07, duration: 0.5 }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.985 }}
              className={`flex min-h-[64px] items-center gap-4 rounded-2xl border px-5 py-3 text-left transition-colors ${
                selected
                  ? "border-caramel bg-champagne shadow-lift"
                  : "border-milk/70 bg-paper/80 shadow-soft hover:border-caramel/60"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  selected ? "bg-caramel text-cream" : "bg-champagne text-caramel"
                } transition-colors`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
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
