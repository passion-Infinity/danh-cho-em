"use client";

import { motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";

/** Wax seal with a raised rim and a gold "D & H" monogram. `clip` renders one half for the crack. */
function SealFace({ clip }: { clip?: string }) {
  return (
    <span
      aria-hidden
      className="absolute inset-0 flex items-center justify-center text-[#e6d2b0]"
      style={{
        clipPath: clip,
        borderRadius: "47% 53% 50% 50% / 52% 47% 53% 48%",
        background: "radial-gradient(circle at 34% 28%, #b13d4f 0%, #8b2635 48%, #5c1522 100%)",
        boxShadow:
          "inset 0 2px 3px rgba(255,255,255,0.28), inset 0 -4px 6px rgba(0,0,0,0.38), 0 5px 12px rgba(60,10,20,0.45)",
      }}
    >
      <span className="absolute inset-[6px] rounded-full border border-[#e6d2b0]/45" />
      <span className="relative font-display text-[15px] font-semibold italic tracking-wide">D &amp; H</span>
    </span>
  );
}

const LEFT = "polygon(0 0, 55% 0, 45% 30%, 58% 55%, 46% 78%, 54% 100%, 0 100%)";
const RIGHT = "polygon(55% 0, 100% 0, 100% 100%, 54% 100%, 46% 78%, 58% 55%, 45% 30%)";

/** The sealed envelope. `open` cracks the seal and lifts the flap. */
export default function Envelope({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const t = reduce ? 0.01 : 1;
  const c = copy.ritual;

  return (
    <div className="relative mx-auto aspect-[17/13] w-[min(88vw,340px)] md:w-[min(88vw,420px)]" style={{ perspective: 1100 }}>
      {/* back */}
      <div className="absolute inset-0 rounded-md shadow-lift" style={{ background: "linear-gradient(180deg,#efe3cf,#e3d2b5)" }} />

      {/* letter peeking out as the flap lifts */}
      <motion.div
        initial={false}
        animate={open ? { y: -64 } : { y: 0 }}
        transition={{ duration: 0.9 * t, delay: open ? 0.55 * t : 0, ease: [0.22, 1, 0.36, 1] }}
        className="paper absolute inset-x-5 bottom-4 top-5 rounded-sm border border-gold-400/40"
      />

      {/* front face with folds, thread border and address */}
      <div className="absolute inset-0 rounded-md" style={{ background: "linear-gradient(180deg,#f3e8d4,#e8d8bc)" }}>
        <svg viewBox="0 0 340 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <polygon points="0,260 170,128 340,260" fill="#f6ecda" stroke="#c59b6d" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="0" y1="0" x2="150" y2="150" stroke="#c59b6d" strokeOpacity="0.28" strokeWidth="1" />
          <line x1="340" y1="0" x2="190" y2="150" stroke="#c59b6d" strokeOpacity="0.28" strokeWidth="1" />
        </svg>
        <span className="pointer-events-none absolute inset-[7px] rounded-[5px] border border-gold-400/70" />
        <div className="absolute inset-x-0 top-[67%] px-8 text-center">
          <p className="font-display text-[1rem] font-medium leading-tight text-mocha">{c.envTitle}</p>
          <p className="mt-1 text-[10.5px] tracking-[0.14em] text-muted">{c.envFrom}</p>
        </div>
      </div>

      {/* stamp + postmark */}
      <div className="pointer-events-none absolute right-3.5 top-3.5 z-10 h-14 w-11" aria-hidden>
        <svg viewBox="0 0 44 56" className="h-full w-full">
          <rect x="1" y="1" width="42" height="54" fill="#fffdf8" stroke="#c59b6d" strokeWidth="1.6" strokeDasharray="2.2 1.8" />
          <rect x="6" y="6" width="32" height="44" fill="#f4e6d8" stroke="#8b2635" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M22 17l2.6 6.3 6.8.5-5.2 4.4 1.7 6.6L22 31l-5.9 3.8 1.7-6.6-5.2-4.4 6.8-.5z" fill="#8b2635" fillOpacity="0.85" />
        </svg>
      </div>
      <svg viewBox="0 0 80 80" className="pointer-events-none absolute right-9 top-1.5 z-10 h-[76px] w-[76px] -rotate-[14deg]" aria-hidden>
        <defs>
          <path id="pm" d="M40,40 m-27,0 a27,27 0 1,1 54,0 a27,27 0 1,1 -54,0" />
        </defs>
        <g fill="none" stroke="#8b2635" strokeOpacity="0.5">
          <circle cx="40" cy="40" r="35" strokeWidth="1.2" />
          <circle cx="40" cy="40" r="19" strokeWidth="0.8" />
        </g>
        <text fill="#8b2635" fillOpacity="0.55" fontSize="6.6" fontFamily="var(--font-sans), sans-serif" fontWeight="600">
          <textPath href="#pm" textLength="162" lengthAdjust="spacing">{c.postmark} ·</textPath>
        </text>
        <g stroke="#8b2635" strokeOpacity="0.4" strokeWidth="1" fill="none">
          <path d="M-14 36q4-4 8 0t8 0t8 0" transform="translate(0,0)" />
          <path d="M-14 42q4-4 8 0t8 0t8 0" />
        </g>
      </svg>

      {/* top flap */}
      <motion.div
        initial={false}
        animate={open ? { rotateX: 180, opacity: [1, 1, 0] } : { rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.85 * t, delay: open ? 0.3 * t : 0, ease: "easeInOut", opacity: { duration: 0.85 * t, delay: open ? 0.3 * t : 0, times: [0, 0.6, 1] } }}
        className="absolute inset-x-0 top-0 h-[54%]"
        style={{ transformOrigin: "top center", transformStyle: "preserve-3d", zIndex: open ? 0 : 5 }}
      >
        <svg viewBox="0 0 340 140" preserveAspectRatio="none" className="h-full w-full" aria-hidden style={{ backfaceVisibility: "hidden" }}>
          <defs>
            <linearGradient id="flapg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f9efdd" />
              <stop offset="1" stopColor="#e9d9bd" />
            </linearGradient>
          </defs>
          <polygon points="0,0 340,0 170,140" fill="url(#flapg)" stroke="#c59b6d" strokeOpacity="0.7" strokeWidth="1.3" />
          <polygon points="14,7 326,7 170,128" fill="none" stroke="#c59b6d" strokeOpacity="0.5" strokeWidth="0.9" />
        </svg>
      </motion.div>

      {/* wax seal */}
      <div className="absolute left-1/2 top-[54%] z-20 h-[3.6rem] w-[3.6rem] -translate-x-1/2 -translate-y-1/2">
        {!open ? (
          <button
            type="button"
            onClick={onOpen}
            aria-label={c.sealLabel}
            className={`relative block h-full w-full rounded-full ${reduce ? "" : "animate-pulseGlow"}`}
          >
            <SealFace />
          </button>
        ) : (
          <>
            <motion.span className="absolute inset-0" initial={{ x: 0, rotate: 0, opacity: 1 }} animate={{ x: -16, y: 8, rotate: -16, opacity: 0 }} transition={{ duration: 0.7 * t, ease: "easeOut" }}>
              <SealFace clip={LEFT} />
            </motion.span>
            <motion.span className="absolute inset-0" initial={{ x: 0, rotate: 0, opacity: 1 }} animate={{ x: 16, y: 10, rotate: 18, opacity: 0 }} transition={{ duration: 0.7 * t, ease: "easeOut" }}>
              <SealFace clip={RIGHT} />
            </motion.span>
          </>
        )}
      </div>
    </div>
  );
}
