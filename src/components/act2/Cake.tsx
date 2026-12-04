"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  lit: boolean;
  /** -1..1: how far the flames lean (swipe / breath). */
  lean?: number;
  className?: string;
};

const CANDLES = [
  { x: 128, h: 44, stripe: "#E9D6BD" },
  { x: 160, h: 54, stripe: "#F1E9DD" },
  { x: 192, h: 44, stripe: "#E9D6BD" },
];

const DRIPS_BOTTOM = [
  [62, 22], [86, 34], [114, 18], [142, 30], [170, 20], [198, 36], [226, 22], [250, 28],
];
const DRIPS_TOP = [
  [104, 20], [126, 30], [150, 16], [174, 28], [198, 20], [214, 24],
];

/** An elegant two-tier cake drawn in SVG, with flickering (and extinguishable) candles. */
export default function Cake({ lit, lean = 0, className = "" }: Props) {
  const reduce = useReducedMotion();
  return (
    <div className={`relative mx-auto aspect-square w-[min(78vw,340px)] ${className}`}>
      {/* ambient candle glow */}
      <div
        aria-hidden
        className={`absolute left-1/2 top-[8%] h-[70%] w-[90%] -translate-x-1/2 rounded-full transition-opacity duration-[1600ms] ${
          lit ? "animate-glow" : "opacity-30"
        }`}
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,214,150,0.55), rgba(255,190,110,0.18) 55%, transparent 75%)",
        }}
      />
      <svg
        viewBox="0 0 320 320"
        role="img"
        aria-label={lit ? "Chiếc bánh sinh nhật với ba ngọn nến đang cháy" : "Chiếc bánh sinh nhật, nến đã được thổi tắt"}
        className="relative h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="tierBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F5EAD8" />
            <stop offset="1" stopColor="#E6D3B8" />
          </linearGradient>
          <linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FAF1E2" />
            <stop offset="1" stopColor="#EBDAC0" />
          </linearGradient>
          <radialGradient id="flameGlow">
            <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FFB45E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="flameBody" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F5A04A" />
            <stop offset="0.55" stopColor="#FFD27A" />
            <stop offset="1" stopColor="#FFF3CF" />
          </linearGradient>
        </defs>

        {/* plate */}
        <ellipse cx="160" cy="292" rx="150" ry="17" fill="#2A1F19" opacity="0.35" />
        <ellipse cx="160" cy="286" rx="148" ry="16" fill="#E9D6BD" />
        <ellipse cx="160" cy="283" rx="128" ry="11" fill="#F1E9DD" />

        {/* bottom tier */}
        <rect x="45" y="190" width="230" height="94" rx="16" fill="url(#tierBottom)" />
        <rect x="45" y="226" width="230" height="3" fill="#D8C4AD" opacity="0.7" />
        <rect x="45" y="190" width="230" height="14" rx="7" fill="#8A6244" />
        {DRIPS_BOTTOM.map(([x, h]) => (
          <rect key={x} x={x - 6} y={196} width="12" height={h} rx="6" fill="#8A6244" />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={64 + i * 14.5} cy={274} r="3.2" fill="#FBF4E8" />
        ))}

        {/* top tier */}
        <rect x="88" y="128" width="144" height="70" rx="14" fill="url(#tierTop)" />
        <rect x="88" y="164" width="144" height="3" fill="#D8C4AD" opacity="0.7" />
        <rect x="88" y="128" width="144" height="13" rx="6.5" fill="#A77B55" />
        {DRIPS_TOP.map(([x, h]) => (
          <rect key={x} x={x - 5.5} y={134} width="11" height={h} rx="5.5" fill="#A77B55" />
        ))}

        {/* berries */}
        {[104, 124, 196, 216].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={124 - (i % 2) * 2} r="8" fill="#A94B4B" />
            <circle cx={x - 2.5} cy={121 - (i % 2) * 2} r="2.2" fill="#E59A93" opacity="0.8" />
          </g>
        ))}
        <path d="M226 118 q10 -14 22 -8 q-6 12 -22 8z" fill="#7A8B5A" />
        <path d="M94 118 q-10 -14 -22 -8 q6 12 22 8z" fill="#7A8B5A" />

        {/* candles */}
        {CANDLES.map((c, i) => {
          const top = 130 - c.h;
          return (
            <g key={c.x}>
              <rect x={c.x - 4} y={top} width="8" height={c.h} rx="3" fill="#F7EEDD" />
              {[0.2, 0.45, 0.7].map((f) => (
                <rect key={f} x={c.x - 4} y={top + c.h * f} width="8" height="4" fill={c.stripe} opacity="0.95" transform={`rotate(0)`} />
              ))}
              <rect x={c.x - 0.8} y={top - 6} width="1.6" height="7" rx="0.8" fill="#4A372B" />

              {/* flame */}
              <motion.g
                initial={false}
                animate={lit ? { opacity: 1, scale: 1, rotate: lean * 32, skewX: lean * -18 } : { opacity: 0, scale: 0.15, y: -6 }}
                transition={lit ? { type: "spring", stiffness: 260, damping: 14 } : { duration: reduce ? 0.01 : 0.55, delay: reduce ? 0 : i * 0.14, ease: "easeIn" }}
                style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
              >
                <circle cx={c.x} cy={top - 18} r="22" fill="url(#flameGlow)" opacity="0.8" />
                <path
                  className={reduce ? "" : "animate-flicker"}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animationDelay: `${i * 0.23}s` }}
                  d={`M${c.x} ${top - 32} C ${c.x + 8} ${top - 20}, ${c.x + 9} ${top - 11}, ${c.x} ${top - 5} C ${c.x - 9} ${top - 11}, ${c.x - 8} ${top - 20}, ${c.x} ${top - 32}Z`}
                  fill="url(#flameBody)"
                />
                <ellipse cx={c.x} cy={top - 11} rx="2.6" ry="4.5" fill="#fff7e0" opacity="0.9" />
              </motion.g>

              {/* smoke when the flame goes out */}
              {!lit &&
                !reduce &&
                [0, 1, 2].map((s) => (
                  <motion.circle
                    key={s}
                    cx={c.x}
                    cy={top - 8}
                    r={3 + s}
                    fill="#CFC3D8"
                    initial={{ opacity: 0.55, y: 0, x: 0 }}
                    animate={{ opacity: 0, y: -44 - s * 12, x: (s - 1) * 9 }}
                    transition={{ duration: 2.2, delay: i * 0.14 + s * 0.2, ease: "easeOut" }}
                  />
                ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
