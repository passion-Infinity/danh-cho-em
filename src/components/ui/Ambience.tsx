"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Fixed background canvas: a few slow motes of gold dust in warm light.
 * Capped at 2x DPR, paused when the tab is hidden, static when reduced motion.
 */
export default function Ambience() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    const r = (a: number, b: number) => a + Math.random() * (b - a);
    type Mote = { x: number; y: number; s: number; sp: number; p: number; d: number };
    let motes: Mote[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 600 ? 14 : 24;
      motes = Array.from({ length: n }, () => ({ x: r(0, w), y: r(0, h), s: r(1.2, 3), sp: r(4, 10), p: r(0, 6.28), d: r(-3, 3) }));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        if (!reduce) {
          m.y -= m.sp * dt;
          m.x += m.d * dt + Math.sin(t / 2600 + m.p) * 4 * dt;
          if (m.y < -10) {
            m.y = h + 10;
            m.x = r(0, w);
          }
        }
        const o = 0.25 + 0.4 * Math.abs(Math.sin(t / 2200 + m.p));
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.s * 4);
        g.addColorStop(0, `rgba(197,155,109,${o})`);
        g.addColorStop(1, "rgba(197,155,109,0)");
        ctx.fillStyle = g;
        ctx.fillRect(m.x - m.s * 4, m.y - m.s * 4, m.s * 8, m.s * 8);
      }
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(now, dt);
      raf = requestAnimationFrame(loop);
    };
    if (reduce) draw(0, 0);
    else raf = requestAnimationFrame(loop);
    const vis = () => {
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", vis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
