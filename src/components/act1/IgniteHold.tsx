"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";

const HOLD_MS = 2000;
const R = 66;
const C = 2 * Math.PI * R;

/**
 * Press and hold for 2 seconds: an energy ring fills, the orb brightens, then
 * `onDone` fires. Releasing early drains the ring. Works with pointer, touch,
 * and a held Space/Enter key. Reduced-motion users complete with a single tap.
 */
export default function IgniteHold({ onDone, onProgress }: { onDone: () => void; onProgress?: (p: number) => void }) {
  const reduce = useReducedMotion();
  const [p, setP] = useState(0);
  const [fails, setFails] = useState(0);
  const holding = useRef(false);
  const progress = useRef(0);
  const raf = useRef(0);
  const last = useRef(0);
  const done = useRef(false);
  const cb = useRef({ onDone, onProgress });
  cb.current = { onDone, onProgress };

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    holding.current = false;
    cancelAnimationFrame(raf.current);
    setP(1);
    try {
      navigator.vibrate?.([30, 40, 80]);
    } catch {
      /* ignore */
    }
    cb.current.onDone();
  }, []);

  const tick = useCallback(
    (now: number) => {
      const dt = now - last.current;
      last.current = now;
      progress.current = holding.current
        ? Math.min(1, progress.current + dt / HOLD_MS)
        : Math.max(0, progress.current - (dt / HOLD_MS) * 2.2);
      setP(progress.current);
      cb.current.onProgress?.(progress.current);
      if (progress.current >= 1) return finish();
      if (holding.current || progress.current > 0) raf.current = requestAnimationFrame(tick);
    },
    [finish],
  );

  const press = useCallback(() => {
    if (done.current) return;
    if (reduce) return finish();
    holding.current = true;
    last.current = performance.now();
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(tick);
    try {
      navigator.vibrate?.(12);
    } catch {
      /* ignore */
    }
  }, [finish, reduce, tick]);

  const release = useCallback(() => {
    if (!holding.current) return;
    holding.current = false;
    if (progress.current < 1) setFails((f) => f + 1);
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        aria-label={copy.teaser.hold}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          press();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            press();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") release();
        }}
        onBlur={release}
        onContextMenu={(e) => e.preventDefault()}
        className="no-touch-scroll relative flex h-44 w-44 items-center justify-center rounded-full"
        data-testid="ignite"
      >
        <span
          aria-hidden
          className="absolute inset-4 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(255,226,160,${0.35 + p * 0.65}) 0%, rgba(233,194,127,${0.15 + p * 0.5}) 45%, rgba(233,194,127,0) 72%)`,
            transform: `scale(${1 + p * 0.45})`,
          }}
        />
        <svg viewBox="0 0 160 160" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(233,194,127,0.2)" strokeWidth="4" />
          <circle
            cx="80"
            cy="80"
            r={R}
            fill="none"
            stroke="#F6DDA5"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - p)}
            style={{ filter: "drop-shadow(0 0 6px rgba(246,221,165,0.9))" }}
          />
        </svg>
        <motion.span
          aria-hidden
          className="relative text-4xl"
          animate={reduce ? {} : { scale: [1, 1.12, 1], rotate: p > 0 ? [0, -4, 4, 0] : 0 }}
          transition={{ duration: p > 0 ? 0.35 : 2.4, repeat: Infinity }}
        >
          ✨
        </motion.span>
      </button>
      <p className="mt-3 min-h-[1.5rem] text-sm tracking-wide text-gold-300" aria-live="polite">
        {p > 0.05 ? copy.teaser.holding : copy.teaser.hold}
      </p>
      {fails >= 2 && !reduce && (
        <button type="button" onClick={finish} className="mt-2 text-xs text-muted underline underline-offset-4">
          {copy.teaser.skip}
        </button>
      )}
    </div>
  );
}
