"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Delete, Lock, LockOpen } from "lucide-react";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

const LEN = Math.max(...siteConfig.access.codes.map((c) => c.length), 4);
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"] as const;

export default function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState("");
  const [tries, setTries] = useState(0);
  const [bad, setBad] = useState(0);
  const [ok, setOk] = useState(false);
  const lock = useRef(false);
  const c = copy.lock;

  const check = useCallback(
    (v: string) => {
      if (siteConfig.access.codes.some((code) => code.toLowerCase() === v.toLowerCase())) {
        setOk(true);
        window.setTimeout(onUnlock, reduce ? 300 : 1000);
      } else {
        setTries((t) => t + 1);
        setBad((b) => b + 1);
        try { navigator.vibrate?.([30, 40, 30]); } catch {}
        lock.current = true;
        window.setTimeout(() => {
          setValue("");
          lock.current = false;
        }, 550);
      }
    },
    [onUnlock, reduce],
  );

  const press = useCallback(
    (k: string) => {
      if (ok || lock.current) return;
      if (k === "del") return setValue((v) => v.slice(0, -1));
      setValue((v) => {
        if (v.length >= LEN) return v;
        const n = v + k;
        if (n.length === LEN) window.setTimeout(() => check(n), 160);
        return n;
      });
      try { navigator.vibrate?.(8); } catch {}
    },
    [ok, check],
  );

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("del");
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [press]);

  return (
    <Stage label={c.headline}>
      <motion.div
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/40 bg-paper/60 text-gold-300 shadow-glow backdrop-blur"
        animate={ok ? { rotate: [0, -12, 12, 0], scale: [1, 1.2, 1] } : { y: reduce ? 0 : [0, -4, 0] }}
        transition={ok ? { duration: 0.6 } : { duration: 3, repeat: Infinity }}
      >
        {ok ? <LockOpen className="h-7 w-7" aria-hidden /> : <Lock className="h-7 w-7" aria-hidden />}
      </motion.div>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.headline}</Title>
      <p className="mt-3 text-[15px] text-muted">{c.sub}</p>

      <motion.div
        key={bad}
        animate={bad && !reduce ? { x: [0, -10, 10, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="mt-7 flex justify-center gap-3"
        role="group"
        aria-label={`Mật mã gồm ${LEN} chữ số`}
      >
        {Array.from({ length: LEN }, (_, i) => {
          const filled = i < value.length;
          const active = i === value.length && !ok;
          return (
            <div
              key={i}
              className="flex h-14 w-12 items-center justify-center rounded-2xl text-2xl font-semibold text-gold-200 backdrop-blur-md transition-all duration-200"
              style={{
                background: "linear-gradient(160deg, rgba(255,255,255,0.09), rgba(255,255,255,0.02))",
                boxShadow: ok
                  ? "inset 0 0 0 1.5px #e9c27f, 0 0 18px rgba(233,194,127,0.5)"
                  : bad && lock.current
                    ? "inset 0 0 0 1.5px #e0657a"
                    : active
                      ? "inset 0 0 0 1.5px #e9c27f"
                      : "inset 0 0 0 1px rgba(255,255,255,0.14)",
              }}
            >
              {filled ? <span className="h-3 w-3 rounded-full bg-gold-300 shadow-glow" /> : active ? <span className="h-5 w-px animate-pulse bg-gold-300/80" /> : null}
            </div>
          );
        })}
      </motion.div>

      <p className="mt-4 min-h-[1.5rem] text-sm text-gold-300" role="status" aria-live="polite">
        {ok ? c.success : tries > 0 ? c.wrong[Math.min(tries - 1, c.wrong.length - 1)] : `Gồm ${LEN} chữ số`}
      </p>

      <div className="mt-3 grid w-full max-w-[17rem] grid-cols-3 gap-x-3 gap-y-2.5">
        {KEYS.map((k, i) =>
          k === "" ? (
            <span key={i} />
          ) : (
            <motion.button
              key={k}
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => press(k)}
              aria-label={k === "del" ? "Xoá số cuối" : k}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl font-medium text-[#f5ecd9] backdrop-blur-md active:bg-white/15"
              style={{
                background: "linear-gradient(160deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03))",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)",
              }}
            >
              {k === "del" ? <Delete className="h-5 w-5 text-muted" aria-hidden /> : k}
            </motion.button>
          ),
        )}
      </div>

      <p className="mt-5 text-sm text-muted">{c.hint}</p>
    </Stage>
  );
}
