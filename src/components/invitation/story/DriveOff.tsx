"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** A full-screen "vroom": the car zooms across with speed lines, then we move on. */
export default function DriveOff({ text, onDone }: { text: string; onDone: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = window.setTimeout(onDone, reduce ? 250 : 1900);
    return () => clearTimeout(id);
  }, [onDone, reduce]);

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-40 overflow-hidden bg-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      {!reduce &&
        [18, 30, 44, 58, 70, 82].map((top, i) => (
          <motion.span
            key={top}
            className="absolute h-0.5 rounded-full bg-caramel/40"
            style={{ top: `${top}%`, width: `${22 + (i % 3) * 14}%`, left: 0 }}
            initial={{ x: "120vw", opacity: 0 }}
            animate={{ x: "-60vw", opacity: [0, 1, 0] }}
            transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease: "easeIn" }}
          />
        ))}
      <p className="absolute inset-x-0 top-[26%] text-center font-display text-4xl italic text-caramel sm:text-5xl">
        {text}
      </p>
      <motion.svg
        viewBox="0 0 120 60"
        className="absolute left-0 top-1/2 h-24 w-48 -translate-y-1/2"
        initial={{ x: "-40vw" }}
        animate={{ x: reduce ? "30vw" : ["-40vw", "30vw", "34vw", "130vw"], rotate: [0, 0, -4, 0] }}
        transition={{ duration: 1.7, times: [0, 0.45, 0.6, 1], ease: "easeInOut" }}
      >
        <ellipse cx="60" cy="56" rx="48" ry="3.5" fill="#000" opacity="0.18" />
        <path d="M8 40 Q8 28 22 26 L38 14 Q42 10 48 10 H76 Q82 10 86 14 L98 26 Q112 28 112 40 V44 H8Z" fill="#A77B55" />
        <path d="M42 15 H58 V26 H34Z" fill="#E9D6BD" />
        <path d="M62 15 H78 L90 26 H62Z" fill="#E9D6BD" />
        <rect x="104" y="32" width="8" height="5" rx="2" fill="#FFE2A3" />
        <rect x="8" y="33" width="6" height="5" rx="2" fill="#E8A2A0" />
        {[32, 88].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="44" r="9" fill="#3E3029" />
            <circle cx={cx} cy="44" r="3.6" fill="#E9D6BD" />
          </g>
        ))}
      </motion.svg>
    </motion.div>
  );
}
