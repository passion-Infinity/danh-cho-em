"use client";

import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import type { Stage } from "@/lib/journey";

/** Mỗi chương có một "mưa" biểu tượng riêng, bay lên rất nhẹ ở phía sau nội dung. */
const SETS: Partial<Record<Stage, string[]>> = {
  moments: ["📷", "🤍", "✨", "🎞️"],
  choices: ["🍣", "🧋", "🍓", "🍰", "✨", "🍵"],
  surprises: ["🎁", "🎀", "✨", "💫"],
  somewhere: ["🌊", "☕", "🎬", "📸", "✨", "🌙"],
  date: ["🌸", "✨", "💛", "🕯️"],
  pass: ["🌸", "🌷", "✨", "💐", "🤍"],
};

export default function ChapterFX({ stage }: { stage: Stage }) {
  const reduce = useReducedMotion();
  const set = SETS[stage];
  const items = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        left: (i * 37 + 11) % 96,
        size: 16 + ((i * 7) % 14),
        dur: 15 + ((i * 5) % 11),
        delay: -((i * 2.7) % 18),
        dx: ((i % 2 ? 1 : -1) * (20 + ((i * 11) % 50))),
        rot: (i % 2 ? 1 : -1) * (30 + ((i * 13) % 60)),
      })),
    [],
  );
  if (!set || reduce) return null;
  return (
    <div key={stage} aria-hidden className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {items.map((it, i) => (
        <span
          key={i}
          className="absolute -bottom-10 block opacity-0 will-change-transform"
          style={{
            left: `${it.left}%`,
            fontSize: it.size,
            animation: `fx-rise ${it.dur}s linear ${it.delay}s infinite`,
            ["--fx-dx" as string]: `${it.dx}px`,
            ["--fx-rot" as string]: `${it.rot}deg`,
          }}
        >
          {set[i % set.length]}
        </span>
      ))}
    </div>
  );
}
