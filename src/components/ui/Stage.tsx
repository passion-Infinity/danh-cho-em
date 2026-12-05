"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Full-height, centred wrapper with a soft blur/fade transition between chapters. */
export default function Stage({
  children,
  className = "",
  label,
  wide,
  top,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
  /** Rộng hơn cho chương có nhiều thẻ. */
  wide?: boolean;
  /** Canh lên đầu thay vì giữa màn hình (chương dài). */
  top?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      aria-label={label}
      initial={{ opacity: 0, y: reduce ? 0 : 18, filter: reduce ? "none" : "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: reduce ? 0 : -14, filter: reduce ? "none" : "blur(8px)" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 mx-auto flex overflow-x-clip min-h-[100dvh] w-full ${wide ? "max-w-3xl" : "max-w-md"} flex-col items-center ${top ? "justify-start" : "justify-center"} px-5 pb-6 pt-[4.75rem] text-center ${className}`}
    >
      {children}
    </motion.section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-caramel">{children}</p>;
}

/** Tiêu đề hiện từng từ một (mờ → rõ), trừ khi máy bật chế độ giảm chuyển động. */
export function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const words = typeof children === "string" && !reduce ? children.split(" ") : null;
  return (
    <h1 className={`font-display text-[2rem] font-medium leading-[1.12] text-mocha sm:text-4xl ${className}`}>
      {words
        ? words.map((w, i) => (
            <motion.span
              key={`${w}-${i}`}
              className="inline-block"
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
              {i < words.length - 1 ? "\u00a0" : ""}
            </motion.span>
          ))
        : children}
    </h1>
  );
}
