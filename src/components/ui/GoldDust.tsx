"use client";

import { useReducedMotion } from "framer-motion";

/** A gentle rise of gold specks (no fireworks). Pure CSS, renders nothing for reduced motion. */
export default function GoldDust({ count = 16 }: { count?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute top-0 block rounded-full"
          style={{
            left: `${(i * 53 + 7) % 100}%`,
            width: 3 + (i % 3) * 2,
            height: 3 + (i % 3) * 2,
            background: "radial-gradient(circle, #e6d2b0 0%, #c59b6d 60%, rgba(197,155,109,0) 100%)",
            ["--dx" as string]: `${(i % 2 ? 1 : -1) * (14 + (i % 4) * 10)}px`,
            animation: `rise ${7 + (i % 5)}s ease-out ${(i * 0.45) % 5}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
