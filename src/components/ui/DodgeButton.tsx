"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SPOTS = [
  { x: 46, y: -6 },
  { x: -46, y: 8 },
  { x: 34, y: -10 },
];

/**
 * Nút tinh nghịch: né sang bên mỗi khi em định bấm (rê chuột, chạm hay bàn phím), né vài lần thì biến mất.
 * Chỉ để đùa, không có gì phía sau nút này.
 */
export default function DodgeButton({
  children, teases, gone: goneText, className = "",
}: { children: ReactNode; teases: readonly string[]; gone: string; className?: string }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  const lastAt = useRef(0);
  const max = Math.min(SPOTS.length, teases.length);

  const dodge = () => {
    const now = Date.now();
    if (gone || n >= max || now - lastAt.current < 350) return;
    lastAt.current = now;
    const next = n + 1;
    setN(next);
    if (next >= max) window.setTimeout(() => setGone(true), 1100);
  };
  const spot = n === 0 ? { x: 0, y: 0 } : SPOTS[n - 1];

  return (
    <div className="w-full">
      <div className="relative h-12 w-full">
        <AnimatePresence>
          {!gone && (
            <motion.button
              type="button"
              exit={{ opacity: 0, scale: 0.6 }}
              animate={reduce ? { opacity: n >= max ? 0.4 : 1 } : { x: spot.x, y: spot.y }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              onPointerEnter={(e) => e.pointerType === "mouse" && dodge()}
              onPointerDown={dodge}
              onClick={(e) => e.detail === 0 && dodge()}
              className={`absolute left-1/2 top-0 min-h-[44px] -translate-x-1/2 whitespace-nowrap rounded-full px-5 text-sm text-muted underline-offset-4 hover:underline ${className}`}
            >
              {children}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <p className="min-h-[2.25rem] text-[13px] leading-snug text-gold-300" role="status">
        {n === 0 ? "" : gone ? goneText : teases[n - 1]}
      </p>
    </div>
  );
}
