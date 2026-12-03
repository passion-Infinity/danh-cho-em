"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  step: number;
  total: number;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  children: ReactNode;
  footer?: ReactNode;
};

/** Shared layout for every invitation step: back link, progress, headline. */
export default function StepFrame({
  step,
  total,
  eyebrow,
  title,
  subtitle,
  onBack,
  children,
  footer,
}: Props) {
  const reduce = useReducedMotion();
  const words = title.split(" ");
  const pct = total > 1 ? ((step - 1) / (total - 1)) * 100 : 0;
  return (
    <motion.section
      initial={{ opacity: 0, x: reduce ? 0 : 56 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: reduce ? 0 : -56 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col px-5 pb-12 pt-6 sm:px-8"
      aria-labelledby="step-title"
    >
      <header className="flex h-11 items-center justify-between">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="-ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm text-muted transition hover:bg-champagne/60 hover:text-mocha"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back
          </button>
        ) : (
          <span />
        )}
        <div
          className="relative h-8 w-32"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={step}
          aria-label={`Step ${step} of ${total}`}
        >
          <span className="absolute inset-x-2 top-[22px] h-px bg-milk" aria-hidden />
          <motion.span
            className="absolute left-2 top-[22px] h-px bg-caramel"
            initial={false}
            animate={{ width: `calc((100% - 1rem) * ${pct / 100})` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            aria-hidden
          />
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              aria-hidden
              className={`absolute top-[19px] h-[7px] w-[7px] -translate-x-1/2 rounded-full transition-colors ${
                i + 1 <= step ? "bg-caramel" : "bg-milk"
              }`}
              style={{ left: `calc(0.5rem + (100% - 1rem) * ${total > 1 ? i / (total - 1) : 0})` }}
            />
          ))}
          <motion.span
            aria-hidden
            className="absolute top-0 text-lg leading-none"
            style={{ scaleX: -1, x: "-50%" }}
            initial={false}
            animate={{ left: `calc(0.5rem + (100% - 1rem) * ${pct / 100})`, y: reduce ? 0 : [0, -3, 0] }}
            transition={{
              left: { type: "spring", stiffness: 120, damping: 18 },
              y: { duration: 0.5 },
            }}
          >
            🚗
          </motion.span>
        </div>
      </header>

      <div className="mt-8 text-center sm:mt-12">
        {eyebrow && (
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-caramel">{eyebrow}</p>
        )}
        <h1
          id="step-title"
          aria-label={title}
          className="font-display text-[2.1rem] font-medium leading-[1.1] text-mocha sm:text-5xl"
        >
          {words.map((w, i) => (
            <span key={`${w}-${i}`} aria-hidden>
            <motion.span
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: 26, rotate: i % 2 ? 4 : -4 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.1 + i * 0.07 }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      <div className="mt-8 flex-1 sm:mt-10">{children}</div>
      {footer && <div className="mt-8 flex flex-col items-center gap-3">{footer}</div>}
    </motion.section>
  );
}
