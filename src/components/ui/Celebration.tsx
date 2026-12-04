"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type Kind = "confetti" | "spark" | "rocket";
type Particle = {
  kind: Kind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  g: number;
  drag: number;
  life: number;
  ttl: number;
  size: number;
  color: string;
  rot: number;
  vr: number;
};

const CONFETTI = ["#F6DDA5", "#E3AE6E", "#FFF1C9", "#F2A7A0", "#D9A55B", "#C9B8F0", "#FFD9B0"];
const FIREWORK = ["#FFE2A3", "#F4B67A", "#F1E9DD", "#E8A2A0", "#E3B96B", "#FFD1B0"];
const MAX_PARTICLES = 520;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Confetti + fireworks on a single canvas. Increment `trigger` to fire a show.
 * The loop only runs while there is something on screen, and is skipped
 * entirely when the visitor prefers reduced motion.
 */
export default function Celebration({
  trigger,
  fireworks = true,
}: {
  trigger: number;
  /** false = confetti only (used for the light-hearted story moments) */
  fireworks?: boolean;
}) {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const timers = useRef<number[]>([]);
  const pending = useRef(0);
  const raf = useRef(0);
  const running = useRef(false);
  const size = useRef({ w: 0, h: 0, dpr: 1 });

  // keep the canvas sharp, capped at 2x for performance
  useEffect(() => {
    const resize = () => {
      const c = canvasRef.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      size.current = { w, h, dpr };
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  useEffect(() => {
    if (!trigger || reduce) return;
    const { w, h } = size.current;

    const add = (p: Particle) => {
      if (particles.current.length < MAX_PARTICLES) particles.current.push(p);
    };

    const confetti = (x: number, y: number, angle: number, spread: number, count: number, speed: number) => {
      for (let i = 0; i < count; i++) {
        const a = angle + rnd(-spread, spread);
        const s = rnd(speed * 0.5, speed);
        add({
          kind: "confetti", x, y,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          g: 0.16, drag: 0.985, life: 0, ttl: rnd(110, 190),
          size: rnd(6, 11), color: pick(CONFETTI), rot: rnd(0, 6.28), vr: rnd(-0.25, 0.25),
        });
      }
    };

    const rocket = () => {
      const x = rnd(w * 0.15, w * 0.85);
      const targetY = rnd(h * 0.12, h * 0.42);
      const ttl = rnd(34, 46);
      add({
        kind: "rocket", x, y: h + 10,
        vx: rnd(-0.5, 0.5), vy: -((h + 10 - targetY) / ttl),
        g: 0, drag: 1, life: 0, ttl, size: 2, color: "#FFE9BC", rot: 0, vr: 0,
      });
    };

    // cannons from both bottom corners + a gentle shower from the top
    const n = fireworks ? 70 : 45;
    confetti(0, h, -Math.PI / 3, 0.35, n, 17);
    confetti(w, h, (-2 * Math.PI) / 3, 0.35, n, 17);
    for (let i = 0; i < 4; i++) {
      pending.current++;
      timers.current.push(
        window.setTimeout(() => {
          pending.current--;
          confetti(rnd(0, w), -10, Math.PI / 2, 0.6, 24, 4);
          start();
        }, 500 + i * 650),
      );
    }
    const show = fireworks ? Math.min(8, Math.max(5, Math.round(w / 140))) : 0;
    for (let i = 0; i < show; i++) {
      pending.current++;
      timers.current.push(
        window.setTimeout(() => {
          pending.current--;
          rocket();
          start();
        }, 250 + i * 620 + rnd(0, 250)),
      );
    }
    start();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, reduce]);

  function start() {
    if (running.current) return;
    running.current = true;
    let last = performance.now();

    const frame = (now: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) {
        running.current = false;
        return;
      }
      const dt = Math.min((now - last) / 16.667, 2.5);
      last = now;
      const { dpr, h } = size.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const next: Particle[] = [];
      for (const p of particles.current) {
        p.life += dt;
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.g * dt;
        const px = p.x;
        const py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;

        if (p.kind === "rocket") {
          if (p.life >= p.ttl) {
            // explode into sparks
            const color = pick(FIREWORK);
            const n = 46;
            for (let i = 0; i < n; i++) {
              const a = (i / n) * Math.PI * 2;
              const s = rnd(2, 5.2);
              next.push({
                kind: "spark", x: p.x, y: p.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
                g: 0.045, drag: 0.972, life: 0, ttl: rnd(55, 95),
                size: rnd(1.4, 2.6), color: Math.random() < 0.25 ? "#FFF6DD" : color, rot: 0, vr: 0,
              });
            }
            continue;
          }
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px - p.vx * 3, py - p.vy * 3);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          next.push(p);
          continue;
        }

        const t = p.life / p.ttl;
        if (t >= 1 || p.y > h + 30) continue;

        if (p.kind === "spark") {
          ctx.globalAlpha = Math.max(0, 1 - t) ** 1.4;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        } else {
          ctx.globalAlpha = t > 0.8 ? (1 - t) / 0.2 : 1;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, Math.cos(p.life * 0.18 + p.rot)); // flutter
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
          ctx.restore();
        }
        next.push(p);
      }
      particles.current = next;
      ctx.globalAlpha = 1;

      if (next.length > 0 || pending.current > 0) {
        raf.current = requestAnimationFrame(frame);
      } else {
        running.current = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    raf.current = requestAnimationFrame(frame);
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
