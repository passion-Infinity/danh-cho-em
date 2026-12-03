"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export type SignatureHandle = { clear: () => void; toDataURL: () => string | null; isEmpty: () => boolean };

/** A tiny pointer-driven signature pad (finger, stylus or mouse). */
const SignaturePad = forwardRef<SignatureHandle, { onChange?: (hasInk: boolean) => void; label: string; hint: string }>(
  function SignaturePad({ onChange, label, hint }, ref) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const drawing = useRef(false);
    const last = useRef({ x: 0, y: 0 });
    const [hasInk, setHasInk] = useState(false);

    useEffect(() => {
      const c = canvas.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = c.getBoundingClientRect();
      c.width = rect.width * dpr;
      c.height = rect.height * dpr;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#514034";
    }, []);

    useImperativeHandle(ref, () => ({
      clear: () => {
        const c = canvas.current;
        c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
        setHasInk(false);
        onChange?.(false);
      },
      isEmpty: () => !hasInk,
      toDataURL: () => {
        const c = canvas.current;
        if (!c || !hasInk) return null;
        // downscale so what we keep is small
        const out = document.createElement("canvas");
        out.width = 360;
        out.height = Math.round((360 * c.height) / c.width);
        out.getContext("2d")?.drawImage(c, 0, 0, out.width, out.height);
        return out.toDataURL("image/png");
      },
    }));

    const pos = (e: React.PointerEvent) => {
      const r = canvas.current!.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    return (
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-sm font-medium text-mocha">{label}</span>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-milk bg-paper/80 shadow-[inset_0_1px_2px_rgba(81,64,52,0.06)]">
          <canvas
            ref={canvas}
            className="block h-40 w-full cursor-crosshair touch-none"
            role="img"
            aria-label={label}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drawing.current = true;
              last.current = pos(e);
            }}
            onPointerMove={(e) => {
              if (!drawing.current) return;
              const ctx = canvas.current?.getContext("2d");
              if (!ctx) return;
              const p = pos(e);
              ctx.beginPath();
              ctx.moveTo(last.current.x, last.current.y);
              ctx.lineTo(p.x, p.y);
              ctx.stroke();
              last.current = p;
              if (!hasInk) {
                setHasInk(true);
                onChange?.(true);
              }
            }}
            onPointerUp={() => (drawing.current = false)}
            onPointerCancel={() => (drawing.current = false)}
          />
          {!hasInk && (
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-xl italic text-muted/60">
              {hint}
            </span>
          )}
          <span className="pointer-events-none absolute inset-x-6 bottom-9 border-b border-dashed border-milk" aria-hidden />
        </div>
      </div>
    );
  },
);

export default SignaturePad;
