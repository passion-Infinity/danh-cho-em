"use client";

import { useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import EmojiBurst from "../../ui/EmojiBurst";

type Props = {
  labels: string[];
  /** "run": hops away from pointer/finger. "react": shakes and cheekily changes its mind. */
  mode: "run" | "react";
  variant?: "soft" | "ghost";
  emoji?: string;
  onDone: (steps: number) => void;
  disabled?: boolean;
};

// Always hops far enough vertically (>= a button height) to leave the pointer behind.
const jump = () => ({
  x: (Math.random() - 0.5) * 180,
  y: (Math.random() < 0.5 ? -1 : 1) * (58 + Math.random() * 24),
});

const styles = {
  soft: "border-milk/70 bg-champagne text-mocha hover:bg-[#e0c9a9]",
  ghost: "border-milk bg-transparent text-mocha hover:bg-champagne/60",
};

/**
 * A playful button that makes her work for it.
 *  run   : dodges her pointer/finger, cycling through labels, then surrenders.
 *  react : wobbles, pops emoji and changes its label a few times before accepting.
 * Reduced motion: no running/shaking; it simply shows the last label and works.
 */
export default function RunawayButton({ labels, mode, variant = "ghost", emoji = "🍽️", onDone, disabled }: Props) {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const last = labels.length - 1;
  const [step, setStep] = useState(0);
  const [burst, setBurst] = useState(0);
  const done = reduce || step >= last;

  const advance = () => {
    if (done) return;
    const next = step + 1;
    setStep(next);
    if (mode === "run") {
      controls.start({ ...(next >= last ? { x: 0, y: 0 } : jump()), transition: { type: "spring", stiffness: 420, damping: 18 } });
    } else {
      setBurst((b) => b + 1);
      controls.start({ x: [0, -9, 9, -7, 7, -3, 0], scale: [1, 1.08, 1], transition: { duration: 0.5 } });
    }
  };

  return (
    <span className="relative inline-flex">
      <motion.button
        type="button"
        animate={controls}
        disabled={disabled}
        onPointerEnter={(e) => mode === "run" && e.pointerType === "mouse" && advance()}
        onPointerDown={(e) => mode === "run" && e.pointerType !== "mouse" && advance()}
        onClick={() => {
          if (done) onDone(step);
          else advance(); // taps / keyboard also play the game
        }}
        className={`inline-flex min-h-[48px] items-center justify-center rounded-full border px-7 py-3 text-[15px] font-medium transition-colors ${styles[variant]}`}
      >
        {reduce ? labels[last] : labels[step]}
      </motion.button>
      <EmojiBurst emoji={emoji} burstKey={burst} />
    </span>
  );
}
