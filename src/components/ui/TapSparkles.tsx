"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Spark = { id: number; x: number; y: number; dx: number; dy: number; s: number; c: string };
const COLORS = ["#f6dda5", "#e9c27f", "#ffd1de", "#fff1c9"];

/** Chạm đâu, đốm sáng bung ra đó; rê chuột thì để lại vệt lấp lánh. Không chặn thao tác nào. */
export default function TapSparkles() {
  const reduce = useReducedMotion();
  const [list, setList] = useState<Spark[]>([]);
  const id = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const add = (x: number, y: number, n: number, far: number) => {
      const fresh: Spark[] = Array.from({ length: n }, (_, k) => {
        const a = (Math.PI * 2 * k) / n + Math.random();
        return { id: ++id.current, x, y, dx: Math.cos(a) * far * (0.5 + Math.random()), dy: Math.sin(a) * far * (0.5 + Math.random()), s: 4 + Math.random() * 5, c: COLORS[k % COLORS.length] };
      });
      setList((l) => [...l.slice(-30), ...fresh]);
      window.setTimeout(() => setList((l) => l.filter((s) => !fresh.includes(s))), 800);
    };
    const down = (e: PointerEvent) => add(e.clientX, e.clientY, 7, 42);
    const move = (e: PointerEvent) => {
      const now = performance.now();
      if (e.pointerType !== "mouse" || now - last.current < 70) return;
      last.current = now;
      add(e.clientX, e.clientY, 1, 14);
    };
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
    };
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {list.map((s) => (
        <span
          key={s.id}
          className="absolute block rounded-full"
          style={{
            left: s.x, top: s.y, width: s.s, height: s.s, background: s.c, boxShadow: `0 0 8px ${s.c}`,
            transition: "transform 0.75s ease-out, opacity 0.75s ease-out",
            transform: "translate(-50%,-50%)",
            animation: "none",
            ...({ ["--dx" as string]: `${s.dx}px`, ["--dy" as string]: `${s.dy}px` }),
          }}
          ref={(el) => {
            if (el && !el.dataset.go) {
              el.dataset.go = "1";
              requestAnimationFrame(() => {
                el.style.transform = `translate(calc(-50% + ${s.dx}px), calc(-50% + ${s.dy}px)) scale(0.2)`;
                el.style.opacity = "0";
              });
            }
          }}
        />
      ))}
    </div>
  );
}
