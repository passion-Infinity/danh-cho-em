"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * A little shower of emoji that floats up from the middle of its (relative)
 * parent. Change `burstKey` to fire it again. Renders nothing when burstKey is 0.
 */
export default function EmojiBurst({
  emoji,
  burstKey,
  count = 7,
}: {
  emoji: string;
  burstKey: number;
  count?: number;
}) {
  const reduce = useReducedMotion();
  if (!burstKey || reduce) return null;
  return (
    <span
      key={burstKey}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
    >
      {Array.from({ length: count }, (_, i) => {
        const dir = i % 2 ? 1 : -1;
        return (
          <motion.span
            key={i}
            className="absolute text-xl"
            initial={{ opacity: 0, y: 0, x: 0, scale: 0.4, rotate: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: -70 - (i % 4) * 22,
              x: dir * (10 + ((i * 17) % 46)),
              scale: [0.4, 1.15, 1],
              rotate: dir * (10 + i * 8),
            }}
            transition={{ duration: 1.25, delay: i * 0.05, ease: "easeOut" }}
          >
            {emoji}
          </motion.span>
        );
      })}
    </span>
  );
}
