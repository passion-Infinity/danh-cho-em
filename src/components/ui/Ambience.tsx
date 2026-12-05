"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Fixed background canvas: faint twinkling stars + slow golden fireflies.
 * Capped at 2x DPR, paused when the tab is hidden, static when reduced motion.
 */
export default function Ambience({ warmth = 0 }: { warmth?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const warm = useRef(warmth);
  warm.current = warmth;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const r = (a: number, b: number) => a + Math.random() * (b - a);
    type Star = { x: number; y: number; s: number; p: number; v: number };
    type Fly = { x: number; y: number; a: number; sp: number; p: number; s: number };
    let stars: Star[] = [];
    let flies: Fly[] = [];
    type Snow = { x: number; y: number; s: number; v: number; d: number; p: number };
    let snow: Snow[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (w * h) / 9000));
      stars = Array.from({ length: n }, () => ({ x: r(0, w), y: r(0, h), s: r(0.4, 1.5), p: r(0, 6.28), v: r(0.6, 1.8) }));
      flies = Array.from({ length: w < 600 ? 12 : 20 }, () => ({ x: r(0, w), y: r(0, h), a: r(0, 6.28), sp: r(6, 16), p: r(0, 6.28), s: r(1.4, 3) }));
      snow = Array.from({ length: w < 600 ? 45 : 90 }, () => ({ x: r(0, w), y: r(0, h), s: r(0.8, 2.8), v: r(14, 40), d: r(8, 22), p: r(0, 6.28) }));
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = performance.now();
    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const tw = reduce ? 0.7 : 0.45 + 0.55 * Math.sin(t / 1000 * s.v + s.p);
        ctx.globalAlpha = Math.max(0.08, tw) * 0.9;
        ctx.fillStyle = "#fff4dc";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.s, 0, 6.283);
        ctx.fill();
      }
      for (const f of flies) {
        if (!reduce) {
          f.a += r(-0.6, 0.6) * dt;
          f.x += Math.cos(f.a) * f.sp * dt;
          f.y += Math.sin(f.a) * f.sp * dt - 2 * dt;
          if (f.x < -20) f.x = w + 20;
          if (f.x > w + 20) f.x = -20;
          if (f.y < -20) f.y = h + 20;
          if (f.y > h + 20) f.y = -20;
        }
        const o = 0.35 + 0.65 * Math.abs(Math.sin(t / 1400 + f.p));
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.s * 6);
        g.addColorStop(0, `rgba(255,214,140,${0.85 * o * (0.6 + warm.current * 0.4)})`);
        g.addColorStop(1, "rgba(255,190,100,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fillRect(f.x - f.s * 6, f.y - f.s * 6, f.s * 12, f.s * 12);
      }
      ctx.fillStyle = "#ffffff";
      for (const f of snow) {
        if (!reduce) {
          f.y += f.v * dt;
          f.x += Math.sin(t / 1500 + f.p) * f.d * dt;
          if (f.y > h + 6) { f.y = -6; f.x = r(0, w); }
        }
        ctx.globalAlpha = 0.35 + f.s * 0.18;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.s, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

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
