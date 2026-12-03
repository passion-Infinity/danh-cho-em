"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

/** A one-shot radial burst of small hearts, used for little moments of joy. */
export default function HeartBurst({ count = 9 }: { count?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const dist = 70 + (i % 3) * 24;
        return (
          <motion.span
            key={i}
            className="absolute text-caramel"
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist - 20,
              opacity: [0, 1, 0],
              scale: [0.3, 1, 0.8],
            }}
            transition={{ duration: 1.3, delay: i * 0.025, ease: "easeOut" }}
          >
            <Heart className="h-4 w-4" fill="currentColor" strokeWidth={0} />
          </motion.span>
        );
      })}
    </span>
  );
}
