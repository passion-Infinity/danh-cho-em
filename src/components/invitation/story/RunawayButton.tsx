"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Props = { labels: string[]; onGiveUp: (dodges: number) => void };

// Always hops far enough vertically (>= a button height) to leave the pointer behind.
const jump = () => ({
  x: (Math.random() - 0.5) * 180,
  y: (Math.random() < 0.5 ? -1 : 1) * (58 + Math.random() * 24),
});

/**
 * A button that politely refuses to be pressed: it hops away from the pointer
 * a few times, changes its mind, and finally surrenders. Works with a mouse,
 * a finger, and the keyboard. Reduced motion: no running, it just surrenders.
 */
export default function RunawayButton({ labels, onGiveUp }: Props) {
  const reduce = useReducedMotion();
  const last = labels.length - 1;
  const [step, setStep] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const surrendered = reduce || step >= last;

  const dodge = () => {
    if (surrendered) return;
    setStep((s) => s + 1);
    setPos(step + 1 >= last ? { x: 0, y: 0 } : jump());
  };

  return (
    <motion.button
      type="button"
      animate={pos}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && dodge()}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") dodge();
      }}
      onClick={() => {
        if (reduce || step >= last) onGiveUp(step);
        else dodge(); // keyboard users get the joke too
      }}
      className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-milk bg-transparent px-7 py-3 text-[15px] font-medium text-mocha transition-colors hover:bg-champagne/60"
    >
      {reduce ? labels[last] : labels[step]}
    </motion.button>
  );
}
