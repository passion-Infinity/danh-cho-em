"use client";

import { motion } from "framer-motion";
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
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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
          className="flex items-center gap-1.5"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={step}
          aria-label={`Step ${step} of ${total}`}
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i + 1 === step ? "w-6 bg-caramel" : i + 1 < step ? "w-1.5 bg-caramel/60" : "w-1.5 bg-milk"
              }`}
            />
          ))}
        </div>
      </header>

      <div className="mt-8 text-center sm:mt-12">
        {eyebrow && (
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-caramel">{eyebrow}</p>
        )}
        <h1
          id="step-title"
          className="font-display text-[2.1rem] font-medium leading-[1.1] text-mocha sm:text-5xl"
        >
          {title}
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
