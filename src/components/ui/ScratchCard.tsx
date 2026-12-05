"use client";

import { useEffect, useRef, useState } from "react";

/** Thẻ cào: cào bằng ngón tay/chuột, hoặc bấm "Mở nhanh" nếu không tiện cào. */
export default function ScratchCard({
  kicker, text, revealed, onReveal, fast, special = false,
}: { kicker: string; text: string; special?: boolean; revealed: boolean; onReveal: () => void; fast: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(revealed);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [glit, setGlit] = useState<{ id: number; x: number; y: number }[]>([]);
  const gid = useRef(0);
  const gAt = useRef(0);

  useEffect(() => setDone(revealed), [revealed]);

  useEffect(() => {
    const c = ref.current;
    if (!c || done) return;
    const paint = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.max(1, Math.round(r.width * dpr));
      c.height = Math.max(1, Math.round(r.height * dpr));
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const g = ctx.createLinearGradient(0, 0, c.width, c.height);
      g.addColorStop(0, "#d9a55b");
      g.addColorStop(0.5, "#f6dda5");
      g.addColorStop(1, "#b9823d");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(58,42,47,0.45)";
      ctx.font = `600 ${14 * dpr}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("cào nhẹ ở đây ✦", c.width / 2, c.height / 2 + 5 * dpr);
    };
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, [done]);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const r = c.getBoundingClientRect();
    const k = c.width / r.width;
    const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    const from = last.current ?? { x, y };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 44 * k;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    last.current = { x, y };
    const now = performance.now();
    if (now - gAt.current > 55) {
      gAt.current = now;
      const g = { id: ++gid.current, x: e.clientX - r.left, y: e.clientY - r.top };
      setGlit((l) => [...l.slice(-14), g]);
      window.setTimeout(() => setGlit((l) => l.filter((q) => q.id !== g.id)), 650);
    }
  };
  const check = () => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] < 40) clear++;
    }
    if (clear / total > 0.42) {
      setDone(true);
      onReveal();
    }
  };
  const stop = () => {
    drawing.current = false;
    last.current = null;
  };

  return (
    <div className="w-full">
      <div
        className={`paper-card relative min-h-[5.4rem] overflow-hidden rounded-2xl px-4 py-3 text-center ${special ? "ring-2 ring-[#e9c27f] ring-offset-2 ring-offset-transparent" : ""}`}
        style={special ? { boxShadow: "0 0 0 1px #f6dda5, 0 0 28px 2px rgba(233,194,127,0.65), 0 14px 30px -12px rgba(0,0,0,0.6)", background: "linear-gradient(135deg,#fff3d6,#f3d9a4 55%,#fbe9bd)" } : undefined}
      >
        {special && <span aria-hidden className="pointer-events-none absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.7),transparent_65%)]" />}
        <p className="relative text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8a6a3a]">{special ? "🎁 " : ""}{kicker}</p>
        <p className={special ? "relative mt-0.5 font-script text-[2.1rem] leading-none text-[#7a2a4a]" : "mt-1 font-display text-[1rem] italic leading-relaxed"}>{text}</p>
        {glit.map((g) => (
          <span key={g.id} aria-hidden className="pointer-events-none absolute z-10 block h-2 w-2 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-gold-300 shadow-[0_0_10px_#f6dda5]" style={{ left: g.x, top: g.y }} />
        ))}
        {!done && (
          <canvas
            ref={ref}
            aria-label={`Thẻ cào: ${kicker}`}
            className="absolute inset-0 h-full w-full cursor-pointer"
            style={{ touchAction: "none" }}
            onPointerDown={(e) => {
              drawing.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratch(e);
            }}
            onPointerMove={(e) => drawing.current && scratch(e)}
            onPointerUp={() => {
              stop();
              check();
            }}
            onPointerCancel={stop}
          />
        )}
      </div>
      {!done && (
        <button
          type="button"
          onClick={() => {
            setDone(true);
            onReveal();
          }}
          className="w-full py-1 text-center text-xs font-semibold text-caramel underline-offset-4 hover:underline"
        >
          {fast}
        </button>
      )}
    </div>
  );
}
