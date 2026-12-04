"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

export default function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState("");
  const [tries, setTries] = useState(0);
  const [shake, setShake] = useState(0);
  const [ok, setOk] = useState(false);
  const c = copy.lock;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim().toLowerCase();
    if (siteConfig.access.codes.some((code) => code.toLowerCase() === v)) {
      setOk(true);
      window.setTimeout(onUnlock, reduce ? 200 : 900);
    } else {
      setTries((t) => t + 1);
      setShake((s) => s + 1);
    }
  };

  return (
    <Stage label={c.headline}>
      <motion.div
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/40 bg-paper/60 text-gold-300 shadow-glow backdrop-blur"
        animate={ok ? { rotate: [0, -12, 12, 0], scale: [1, 1.15, 1] } : { y: reduce ? 0 : [0, -4, 0] }}
        transition={ok ? { duration: 0.6 } : { duration: 3, repeat: Infinity }}
      >
        <Lock className="h-7 w-7" aria-hidden />
      </motion.div>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.headline}</Title>
      <p className="mt-3 text-[15px] text-muted">{c.sub}</p>
      <motion.form
        onSubmit={submit}
        key={shake}
        animate={shake && !reduce ? { x: [0, -10, 10, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="card-surface mt-8 w-full space-y-4 p-5"
      >
        <label className="sr-only" htmlFor="code">{c.placeholder}</label>
        <input
          id="code"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={c.placeholder}
          autoComplete="off"
          autoCapitalize="off"
          inputMode="text"
          className="field text-center tracking-[0.3em]"
          disabled={ok}
        />
        <p className="min-h-[1.25rem] text-sm text-gold-300" role="status" aria-live="polite">
          {ok ? c.success : tries > 0 ? c.wrong[Math.min(tries - 1, c.wrong.length - 1)] : ""}
        </p>
        <Button type="submit" disabled={ok || !value.trim()} className="w-full">{c.button}</Button>
        {tries >= 3 && <p className="text-sm text-muted">{c.hint}</p>}
      </motion.form>
    </Stage>
  );
}
