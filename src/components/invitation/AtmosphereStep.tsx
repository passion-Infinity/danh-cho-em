"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import Button from "../ui/Button";
import EmojiBurst from "../ui/EmojiBurst";
import StepFrame from "../ui/StepFrame";

type Props = {
  value: string;
  onChange: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
  stepInfo: { step: number; total: number };
};

const HOME = { x: 50, y: 52 };

/** "Where should tonight happen?" as a little map. Tap a pin and the car drives there. */
export default function AtmosphereStep({ value, onChange, onNext, onBack, stepInfo }: Props) {
  const c = siteConfig.copy.atmosphere;
  const reduce = useReducedMotion();
  const [burst, setBurst] = useState(0);
  const [heading, setHeading] = useState(0);
  const from = useRef(HOME);
  const picked = siteConfig.atmospheres.find((a) => a.id === value);
  // park the car on the road side of the pin so it never covers the label
  const car = picked
    ? { x: picked.x + (HOME.x - picked.x) * 0.45, y: picked.y + (HOME.y - picked.y) * 0.5 }
    : { x: HOME.x, y: HOME.y + 9 };

  const go = (id: string) => {
    const a = siteConfig.atmospheres.find((m) => m.id === id);
    if (!a) return;
    // face the direction of travel (the car emoji faces left by default)
    const dx = a.x - from.current.x;
    setHeading(dx >= 0 ? -1 : 1);
    from.current = { x: a.x, y: a.y };
    if (id !== value) setBurst((n) => n + 1);
    onChange(id);
  };

  return (
    <StepFrame
      step={stepInfo.step}
      total={stepInfo.total}
      title={c.headline}
      subtitle={c.sub}
      onBack={onBack}
      footer={picked ? <Button onClick={onNext}>{c.next} →</Button> : undefined}
    >
      <div className="mx-auto max-w-xl">
        <div
          role="radiogroup"
          aria-label={c.headline}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-4xl border border-milk/70 bg-[#EADFCB] shadow-soft"
        >
          {/* hand-drawn style map */}
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="none">
            <rect width="400" height="300" fill="#EADFCB" />
            <path d="M-10 230 Q80 190 150 240 T400 210 V310 H-10Z" fill="#D9E0CC" opacity="0.9" />
            <ellipse cx="338" cy="238" rx="62" ry="30" fill="#C7D6D2" opacity="0.9" />
            <circle cx="62" cy="68" r="34" fill="#D9E0CC" opacity="0.9" />
            <g fill="none" stroke="#F7F1E7" strokeWidth="9" strokeLinecap="round">
              <path d="M-10 156 Q120 120 200 156 T410 140" />
              <path d="M200 -10 Q170 100 200 156 T170 310" />
              <path d="M60 310 Q110 220 200 156" />
              <path d="M410 40 Q300 90 200 156" />
            </g>
            <g fill="none" stroke="#D8C4AD" strokeWidth="1.5" strokeDasharray="5 6" strokeLinecap="round">
              <path d="M-10 156 Q120 120 200 156 T410 140" />
              <path d="M200 -10 Q170 100 200 156 T170 310" />
            </g>
          </svg>

          {/* the trail from home to the chosen place */}
          {picked && (
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
              <motion.path
                key={picked.id}
                d={`M${HOME.x} ${HOME.y} L${picked.x} ${picked.y}`}
                stroke="#A77B55"
                strokeWidth="0.8"
                strokeDasharray="2 2"
                vectorEffect="non-scaling-stroke"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 0.6 }}
              />
            </svg>
          )}

          {/* home */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
            style={{ left: `${HOME.x}%`, top: `${HOME.y}%` }}
            aria-hidden
          >
            <span className="block text-lg">🏠</span>
            <span className="rounded-full bg-paper/90 px-2 py-0.5 text-[10px] font-medium text-muted">{c.home}</span>
          </div>

          {/* destinations */}
          {siteConfig.atmospheres.map((a) => {
            const selected = a.id === value;
            return (
              <button
                key={a.id}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={a.label}
                onClick={() => go(a.id)}
                className="group absolute -translate-x-1/2 -translate-y-1/2 outline-offset-4"
                style={{ left: `${a.x}%`, top: `${a.y}%` }}
              >
                <motion.span
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  animate={selected ? { scale: 1.18 } : { scale: 1 }}
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 text-2xl shadow-soft transition-colors ${
                    selected ? "border-caramel bg-champagne" : "border-paper bg-paper group-hover:border-caramel/60"
                  }`}
                >
                  {a.emoji}
                  {selected && <EmojiBurst emoji={a.emoji} burstKey={burst} count={6} />}
                </motion.span>
                <span
                  className={`mt-1 block whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    selected ? "bg-mocha text-cream" : "bg-paper/90 text-mocha"
                  }`}
                >
                  {a.short}
                </span>
              </button>
            );
          })}

          {/* the car */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute z-20 text-3xl drop-shadow"
            initial={false}
            animate={{ left: `${car.x}%`, top: `${car.y}%`, scaleX: heading || -1 }}
            transition={{ type: "spring", stiffness: 70, damping: 14 }}
            style={{ x: "-50%", y: "-50%" }}
          >
            🚗
          </motion.span>
        </div>

        <div className="mt-6 min-h-[5.5rem] text-center" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {picked && (
              <motion.p
                key={picked.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 0.5 } }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                className="mx-auto max-w-md font-display text-2xl italic leading-snug text-mocha"
              >
                {picked.reaction}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </StepFrame>
  );
}
