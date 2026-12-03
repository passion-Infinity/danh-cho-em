"use client";

import { motion, useReducedMotion } from "framer-motion";

/** A little car drives toward the "own way" sign, honks, and U-turns. */
export default function UTurnCar() {
  const reduce = useReducedMotion();
  const D = 3.8;
  const times = [0, 0.38, 0.52, 0.72, 1];

  return (
    <div
      className="relative mx-auto h-28 w-full max-w-sm overflow-hidden rounded-3xl border border-milk/60 bg-[#6d5a4b] shadow-soft"
      role="img"
      aria-label="A little car drives forward, honks, then makes a U-turn"
    >
      {/* road */}
      <div className="absolute inset-x-0 top-1/2 h-0 -translate-y-1/2 border-t-[3px] border-dashed border-champagne/50" />
      {/* sign */}
      <div className="absolute right-2 top-2 rounded-lg bg-paper px-2 py-1 text-[11px] font-medium text-mocha shadow-soft">
        my own way →
      </div>
      {/* honk */}
      <motion.span
        aria-hidden
        className="absolute right-[22%] top-3 rounded-full bg-champagne px-2.5 py-1 font-display text-sm font-semibold text-mocha"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={reduce ? { opacity: 1, scale: 1 } : { opacity: [0, 0, 1, 1, 0], scale: [0.4, 0.4, 1.2, 1, 0.8] }}
        transition={{ duration: D, times, ease: "easeOut" }}
      >
        BEEP BEEP!
      </motion.span>

      <div className="absolute inset-0 [perspective:500px]">
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute bottom-3 left-0 h-14 w-28"
          initial={{ x: reduce ? "40%" : "-110%" }}
          animate={
            reduce
              ? { x: "40%" }
              : {
                  x: ["-110%", "170%", "170%", "170%", "20%"],
                  y: [0, 0, 0, -22, 0],
                  rotateY: [0, 0, 0, 180, 180],
                }
          }
          transition={{ duration: D, times, ease: "easeInOut" }}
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
      </div>
    </div>
  );
}
