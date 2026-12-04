"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  /** candles still burning */
  lit: boolean;
  /** 0..1: how far the ribbon has been pulled (lifts the bow, wobbles the lid) */
  pull?: number;
  /** lid off, invitation rising out of the box */
  open: boolean;
  className?: string;
};

const CANDLES = [
  { x: 92, h: 38 },
  { x: 228, h: 46 },
];

/** A wrapped gift box with two lit candles on the lid. Opens to reveal an invitation card. */
export default function GiftBox({ lit, pull = 0, open, className = "" }: Props) {
  const reduce = useReducedMotion();
  const t = reduce ? 0.01 : 1;
  return (
    <div className={`relative mx-auto aspect-square w-[min(80vw,340px)] ${className}`}>
      <div
        aria-hidden
        className={`absolute left-1/2 top-[6%] h-[72%] w-[92%] -translate-x-1/2 rounded-full transition-opacity duration-[1400ms] ${lit ? "animate-glow" : "opacity-40"}`}
        style={{ background: "radial-gradient(closest-side, rgba(255,214,150,0.5), rgba(255,190,110,0.16) 55%, transparent 76%)" }}
      />
      <svg viewBox="0 0 320 320" role="img" aria-label={open ? "Hộp quà đã mở, bên trong là một tấm thiệp mời" : "Hộp quà buộc ruy băng vàng, trên nắp có hai ngọn nến"} className="relative h-full w-full overflow-visible">
        <defs>
          <linearGradient id="gbBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8c3556" />
            <stop offset="1" stopColor="#4a1a30" />
          </linearGradient>
          <linearGradient id="gbLid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a8426a" />
            <stop offset="1" stopColor="#5f2340" />
          </linearGradient>
          <linearGradient id="gbRibbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d9a55b" />
            <stop offset="0.5" stopColor="#fff1c9" />
            <stop offset="1" stopColor="#d9a55b" />
          </linearGradient>
          <radialGradient id="gbFlameGlow">
            <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FFB45E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gbFlame" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F5A04A" />
            <stop offset="0.55" stopColor="#FFD27A" />
            <stop offset="1" stopColor="#FFF3CF" />
          </linearGradient>
        </defs>

        <ellipse cx="160" cy="296" rx="120" ry="12" fill="#000" opacity="0.35" />

        {/* invitation card, hidden inside until the lid comes off */}
        <motion.g
          initial={false}
          animate={open ? { y: -118, rotate: -3 } : { y: 0, rotate: 0 }}
          transition={{ duration: 1 * t, delay: open ? 0.35 * t : 0, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "160px 240px" }}
        >
          <rect x="88" y="160" width="144" height="120" rx="8" fill="#f7efe0" />
          <rect x="96" y="168" width="128" height="104" rx="5" fill="none" stroke="#d9a55b" strokeWidth="1.5" />
          <text x="160" y="205" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="#8a6a3a" letterSpacing="3">THIỆP MỜI</text>
          <path d="M160 248 c-14 -18 -34 -2 -20 14 l20 18 l20 -18 c14 -16 -6 -32 -20 -14z" fill="#d9526f" transform="translate(0 -26) scale(1)" />
        </motion.g>

        {/* box body */}
        <rect x="64" y="180" width="192" height="104" rx="10" fill="url(#gbBody)" />
        <rect x="148" y="180" width="24" height="104" fill="url(#gbRibbon)" />
        <rect x="64" y="180" width="192" height="8" fill="#000" opacity="0.18" />

        {/* lid + ribbon + bow + candles */}
        <motion.g
          initial={false}
          animate={open ? { y: -150, x: 58, rotate: 18, opacity: 0 } : { y: -pull * 6, rotate: pull * (reduce ? 0 : 1.5) }}
          transition={open ? { duration: 0.9 * t, ease: "easeIn" } : { type: "spring", stiffness: 300, damping: 18 }}
          style={{ transformOrigin: "160px 170px" }}
        >
          <rect x="52" y="140" width="216" height="46" rx="10" fill="url(#gbLid)" />
          <rect x="148" y="140" width="24" height="46" fill="url(#gbRibbon)" />
          <motion.g animate={{ y: open ? 0 : -pull * 22, scale: 1 + pull * 0.12 }} style={{ transformOrigin: "160px 134px" }}>
            <ellipse cx="136" cy="132" rx="26" ry="15" transform="rotate(-18 136 132)" fill="url(#gbRibbon)" stroke="#b9823d" strokeWidth="1.5" />
            <ellipse cx="184" cy="132" rx="26" ry="15" transform="rotate(18 184 132)" fill="url(#gbRibbon)" stroke="#b9823d" strokeWidth="1.5" />
            <circle cx="160" cy="138" r="9" fill="#e9c27f" stroke="#b9823d" strokeWidth="1.5" />
          </motion.g>

          {CANDLES.map((c, i) => {
            const top = 142 - c.h;
            return (
              <g key={c.x}>
                <rect x={c.x - 5} y={top} width="10" height={c.h} rx="3" fill="#F7EEDD" />
                {[0.25, 0.55, 0.8].map((f) => (
                  <rect key={f} x={c.x - 5} y={top + c.h * f} width="10" height="4" fill="#E9D6BD" />
                ))}
                <rect x={c.x - 0.8} y={top - 6} width="1.6" height="7" rx="0.8" fill="#4A372B" />
                <motion.g
                  initial={false}
                  animate={lit ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.15, y: -6 }}
                  transition={{ duration: 0.5 * t, delay: i * 0.12 * t }}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                >
                  <circle cx={c.x} cy={top - 18} r="20" fill="url(#gbFlameGlow)" opacity="0.8" />
                  <path
                    className={reduce ? "" : "animate-flicker"}
                    style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animationDelay: `${i * 0.3}s` }}
                    d={`M${c.x} ${top - 32} C ${c.x + 8} ${top - 20}, ${c.x + 9} ${top - 11}, ${c.x} ${top - 5} C ${c.x - 9} ${top - 11}, ${c.x - 8} ${top - 20}, ${c.x} ${top - 32}Z`}
                    fill="url(#gbFlame)"
                  />
                  <ellipse cx={c.x} cy={top - 11} rx="2.6" ry="4.5" fill="#fff7e0" opacity="0.9" />
                </motion.g>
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
                      transition={{ duration: 2, delay: i * 0.12 + s * 0.2, ease: "easeOut" }}
                    />
                  ))}
              </g>
            );
          })}
        </motion.g>
      </svg>
    </div>
  );
}
