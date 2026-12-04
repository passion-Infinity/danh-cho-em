"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Full-height, centred wrapper with a soft blur/fade transition between chapters. */
export default function Stage({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      aria-label={label}
      initial={{ opacity: 0, y: reduce ? 0 : 18, filter: reduce ? "none" : "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: reduce ? 0 : -14, filter: reduce ? "none" : "blur(8px)" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-md flex-col items-center justify-center px-5 pb-16 pt-24 text-center ${className}`}
    >
      {children}
    </motion.section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-caramel">{children}</p>;
}

export function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={`font-display text-[2rem] font-medium leading-[1.12] text-mocha sm:text-4xl ${className}`}>{children}</h1>
  );
}
