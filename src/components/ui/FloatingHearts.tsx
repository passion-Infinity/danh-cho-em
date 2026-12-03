"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

type Props = {
  /** Number of drifting items. Keep it small: subtle is the goal. */
  count?: number;
  tone?: "light" | "dark";
};

// Deterministic pseudo-random so SSR/CSR never disagree and renders are stable.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

/** Slow, quiet drifting hearts and glowing dots. Pointer-events: none. */
export default function FloatingHearts({ count = 12, tone = "light" }: Props) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: rand(i + 1) * 100,
        size: 10 + rand(i + 7) * 14,
        duration: 16 + rand(i + 3) * 14,
        delay: -rand(i + 11) * 24,
        sway: (rand(i + 5) - 0.5) * 60,
        heart: i % 3 === 0,
      })),
    [count],
  );

  if (!mounted || reduce) return null;
  const heartColor = tone === "light" ? "text-caramel/35" : "text-champagne/40";
  const dotColor = tone === "light" ? "bg-caramel/25" : "bg-champagne/35";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((it) => (
        <motion.span
          key={it.id}
          className="absolute bottom-[-40px]"
          style={{ left: `${it.left}%` }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: ["0vh", "-115vh"],
            x: [0, it.sway, -it.sway / 2, 0],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: it.duration,
            delay: it.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {it.heart ? (
            <Heart
              className={heartColor}
              style={{ width: it.size, height: it.size }}
              fill="currentColor"
              strokeWidth={0}
            />
          ) : (
            <span
              className={`block rounded-full ${dotColor}`}
              style={{ width: it.size / 3, height: it.size / 3, filter: "blur(0.5px)" }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
}
