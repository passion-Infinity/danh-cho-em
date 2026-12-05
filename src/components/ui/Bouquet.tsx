"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Bông: [x, y đầu hoa, màu cánh, màu nhị, bán kính] */
const FLOWERS = [
  { x: 100, y: 58, petal: "#f283a5", core: "#ffe29a", r: 17, d: 0.9 },
  { x: 62, y: 84, petal: "#c0485c", core: "#f6dda5", r: 15, d: 1.05 },
  { x: 138, y: 84, petal: "#fff1c9", core: "#e3ae6e", r: 15, d: 1.2 },
  { x: 36, y: 118, petal: "#f6b6c6", core: "#ffe29a", r: 13, d: 1.35 },
  { x: 164, y: 118, petal: "#e88fa0", core: "#fff1c9", r: 13, d: 1.5 },
] as const;

/** Bó hoa nở dần rồi đung đưa nhẹ: món quà đi kèm tấm vé. */
export default function Bouquet({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const still = !!reduce;
  return (
    <div className={`bouquet-sway mx-auto ${className}`} style={still ? { animation: "none" } : undefined} aria-hidden>
      <svg viewBox="0 0 200 230" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="wrap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7efe0" />
            <stop offset="1" stopColor="#e2cfa6" />
          </linearGradient>
          <linearGradient id="bowrib" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d4506d" />
            <stop offset="1" stopColor="#6a1530" />
          </linearGradient>
        </defs>

        {FLOWERS.map((f, i) => (
          <motion.path
            key={`s${i}`}
            d={`M100 188 C100 150 ${f.x} ${f.y + 70} ${f.x} ${f.y}`}
            fill="none"
            stroke="#5f8f6a"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            initial={still ? false : { strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: "easeOut" }}
          />
        ))}
        {[[78, 150, -40], [122, 150, 40], [86, 128, -55], [114, 128, 55]].map(([x, y, r], i) => (
          <motion.ellipse
            key={`l${i}`}
            cx={x} cy={y} rx="12" ry="5" fill="#6fa17a"
            transform={`rotate(${r} ${x} ${y})`}
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 + i * 0.1 }}
          />
        ))}

        {FLOWERS.map((f, i) => (
          <motion.g
            key={`f${i}`}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={still ? false : { scale: 0, rotate: -40, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 12, delay: f.d }}
          >
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse key={a} cx={f.x} cy={f.y - f.r * 0.7} rx={f.r * 0.55} ry={f.r * 0.8} transform={`rotate(${a} ${f.x} ${f.y})`} fill={f.petal} stroke="rgba(120,30,50,0.25)" strokeWidth="0.6" />
            ))}
            <circle cx={f.x} cy={f.y} r={f.r * 0.38} fill={f.core} />
          </motion.g>
        ))}

        {/* giấy gói và nơ */}
        <path d="M58 150 L142 150 L108 222 Q100 228 92 222 Z" fill="url(#wrap)" stroke="#c8a15f" strokeWidth="1" />
        <path d="M58 150 L100 176 L142 150" fill="none" stroke="#c8a15f" strokeWidth="1" opacity="0.7" />
        <g transform="translate(100 176)">
          <path d="M0 0 C-22 -16 -34 -6 -28 6 C-22 16 -6 10 0 0 Z" fill="url(#bowrib)" />
          <path d="M0 0 C22 -16 34 -6 28 6 C22 16 6 10 0 0 Z" fill="url(#bowrib)" />
          <path d="M-3 4 L-14 30 L-5 26 L0 31 Z" fill="url(#bowrib)" />
          <path d="M3 4 L14 30 L5 26 L0 31 Z" fill="url(#bowrib)" />
          <circle r="5" fill="#8c1f3d" />
        </g>
      </svg>
    </div>
  );
}
