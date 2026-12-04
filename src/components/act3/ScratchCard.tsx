"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

const NEED = 0.5; // fraction cleared that counts as "opened"

export default function ScratchCard({ revealed, onReveal, onDone }: { revealed: boolean; onReveal: () => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [open, setOpen] = useState(revealed);
  const [burst, setBurst] = useState(0);
  const moves = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const openRef = useRef(revealed);

  const reveal = () => {
    if (openRef.current) return;
    openRef.current = true;
    setOpen(true);
    setBurst((b) => b + 1);
    try {
      navigator.vibrate?.([30, 40, 30, 40, 90]);
    } catch {
      /* ignore */
    }
    onReveal();
  };

  useEffect(() => {
    const canvas = cv.current;
    const box = wrap.current;
    if (!canvas || !box || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = box.getBoundingClientRect();
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, "#c9b8f0");
    g.addColorStop(0.35, "#f6dda5");
    g.addColorStop(0.65, "#d9a55b");
    g.addColorStop(1, "#fff1c9");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.25})`;
      ctx.fillRect(Math.random() * width, Math.random() * height, 2, 2);
    }
    ctx.fillStyle = "rgba(60,40,20,0.55)";
    ctx.font = "600 15px Helvetica, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(copy.scratch.foil, width / 2, height / 2 + 5);
  }, [revealed]);

  const scratch = (e: React.PointerEvent) => {
    const canvas = cv.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx || openRef.current) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = 38;
    ctx.beginPath();
    const l = last.current ?? { x, y };
    ctx.moveTo(l.x, l.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    last.current = { x, y };
    if (++moves.current % 8 === 0) {
      const dpr = canvas.width / rect.width;
      const w = canvas.width;
      const h = canvas.height;
      const data = ctx.getImageData(0, 0, w, h).data;
      let clear = 0;
      let n = 0;
      const step = 12 * Math.max(1, Math.round(dpr));
      for (let py = 0; py < h; py += step) {
        for (let px = 0; px < w; px += step) {
          n++;
          if (data[(py * w + px) * 4 + 3] < 40) clear++;
        }
      }
      if (clear / n > NEED) reveal();
    }
  };

  const rows = [
    { k: copy.scratch.labels.place, v: siteConfig.secret.place, e: "📍" },
    { k: copy.scratch.labels.dress, v: siteConfig.secret.dressCode, e: "👗" },
    { k: copy.scratch.labels.pickup, v: siteConfig.secret.pickup, e: "🚗" },
  ];

  return (
    <Stage label="Thẻ bí mật">
      <Celebration trigger={burst} />
      <Eyebrow>Chương 3 · Bí mật</Eyebrow>
      <Title>{copy.scratch.title}</Title>
      <p className="mt-3 text-[15px] text-muted">{copy.scratch.sub}</p>

      <div ref={wrap} className="card-surface relative mt-8 w-full overflow-hidden p-5 text-left" data-testid="scratch-card">
        <div className="space-y-4">
          {rows.map((r) => (
            <div key={r.k} className="flex gap-3">
              <span className="text-xl" aria-hidden>{r.e}</span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">{r.k}</p>
                <p className="font-display text-lg leading-snug text-mocha">{r.v}</p>
              </div>
            </div>
          ))}
        </div>
        {!revealed && (
          <motion.canvas
            ref={cv}
            data-testid="scratch-canvas"
            className="no-touch-scroll absolute inset-0 h-full w-full cursor-crosshair"
            animate={{ opacity: open ? 0 : 1 }}
            transition={{ duration: reduce ? 0.01 : 0.7 }}
            style={{ pointerEvents: open ? "none" : "auto" }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              last.current = null;
              scratch(e);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 0 && e.pointerType === "mouse") return;
              scratch(e);
            }}
            onPointerUp={() => (last.current = null)}
            onPointerCancel={() => (last.current = null)}
            aria-hidden
          />
        )}
      </div>

      {!open && (
        <button type="button" onClick={reveal} className="mt-4 text-xs text-muted underline underline-offset-4">
          {copy.scratch.reveal}
        </button>
      )}
      {open && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-6">
          <p className="mx-auto mb-4 max-w-xs text-sm text-muted">{copy.scratch.done}</p>
          <Button onClick={onDone}>{copy.scratch.next}</Button>
        </motion.div>
      )}
    </Stage>
  );
}
