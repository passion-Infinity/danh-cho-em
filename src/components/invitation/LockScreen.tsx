"use client";

import { useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { Lock, LockOpen } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "../ui/Button";
import HeartBurst from "../ui/HeartBurst";

/** The little secret-code gate shown before the invitation. */
export default function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const c = siteConfig.access.copy;
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const [code, setCode] = useState("");
  const [fails, setFails] = useState(0);
  const [ok, setOk] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const typed = code.trim().toLowerCase();
    if (siteConfig.access.codes.some((k) => k.toLowerCase() === typed)) {
      setOk(true);
      window.setTimeout(onUnlock, reduce ? 300 : 1300);
      return;
    }
    setFails((n) => n + 1);
    if (fails + 1 >= 3) setShowHint(true);
    controls.start({ x: [0, -12, 12, -9, 9, -4, 0], transition: { duration: 0.45 } });
    input.current?.select();
  };

  const message = ok ? c.success : fails > 0 ? c.wrong[Math.min(fails - 1, c.wrong.length - 1)] : c.sub;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 mx-auto flex min-h-[100dvh] max-w-md flex-col items-center justify-center px-6 text-center"
      aria-labelledby="lock-title"
    >
      <div className="relative">
        <motion.span
          animate={ok ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : reduce ? undefined : { y: [0, -4, 0] }}
          transition={ok ? { duration: 0.6 } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-champagne text-caramel shadow-soft"
        >
          {ok ? <LockOpen className="h-9 w-9" strokeWidth={1.5} aria-hidden /> : <Lock className="h-9 w-9" strokeWidth={1.5} aria-hidden />}
        </motion.span>
        {ok && <HeartBurst count={10} />}
      </div>

      <p className="mt-7 text-xs font-medium uppercase tracking-[0.3em] text-caramel">{c.eyebrow}</p>
      <h1 id="lock-title" className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
        {c.headline}
      </h1>
      <p className="mt-4 min-h-[3rem] max-w-xs text-[15px] leading-relaxed text-muted" aria-live="polite">
        {message}
      </p>

      <motion.form animate={controls} onSubmit={submit} className="mt-6 flex w-full max-w-xs flex-col items-center gap-4">
        <label className="sr-only" htmlFor="code">
          {c.placeholder}
        </label>
        <input
          id="code"
          ref={input}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={c.placeholder}
          autoComplete="off"
          autoCapitalize="off"
          inputMode="text"
          disabled={ok}
          className="field text-center text-lg tracking-[0.25em] placeholder:tracking-normal"
        />
        <Button type="submit" disabled={ok || !code.trim()}>
          {c.button}
        </Button>
      </motion.form>

      <div className="mt-6 min-h-[3rem]">
        {showHint ? (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display text-lg italic text-caramel">
            {siteConfig.access.hint}
          </motion.p>
        ) : (
          fails > 0 && (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="min-h-[44px] px-3 text-sm text-muted underline underline-offset-4 hover:text-mocha"
            >
              {c.needHint}
            </button>
          )
        )}
      </div>
    </motion.section>
  );
}
