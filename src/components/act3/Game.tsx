"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";
import { siteConfig, type GameQuestion } from "@/config/site";
import type { GameAnswer } from "@/lib/journey";
import { music } from "@/lib/music";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

type Props = {
  answers: GameAnswer[];
  onChange: (i: number, a: GameAnswer) => void;
  /** Called once, when she locks her answers (this is where the silent send starts). */
  onLock: () => void;
};

/** Chặng 3: "Chọn cho vui thôi, anh chốt hết rồi". Nothing on screen hints her answers are saved. */
export default function Game({ answers, onChange, onLock }: Props) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1); // -1 = intro
  const c = copy.game;
  const qs = siteConfig.game;
  const last = step === qs.length - 1;
  const q: GameQuestion | undefined = qs[step];
  const a = answers[step];
  const answered = !!a && (a.pick.length > 0 || a.text.trim().length > 0);
  const slide = reduce ? 0 : 36;

  const toggle = (id: string) => {
    music.sparkle();
    const has = a.pick.includes(id);
    const pick = has ? a.pick.filter((x) => x !== id) : [...a.pick, id].slice(-2);
    onChange(step, { ...a, pick });
  };

  return (
    <Stage label="Chọn cho vui thôi">
      <AnimatePresence mode="wait" initial={false}>
        {step < 0 ? (
          <motion.div key="intro" exit={{ opacity: 0, x: -slide }} className="flex w-full flex-col items-center">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Title>{c.title}</Title>
            <p className="mx-auto mt-4 max-w-sm font-display text-[1.15rem] leading-relaxed text-mocha">{c.intro}</p>
            <Button className="mt-8" onClick={() => setStep(0)}>
              {c.start}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key={`q${step}`}
            initial={{ opacity: 0, x: slide }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -slide }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col items-center"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-caramel">{c.step(step + 1, qs.length)}</p>
            <div className="mt-2 flex gap-1.5" aria-hidden>
              {qs.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all ${i === step ? "w-6 bg-gold-400" : i < step ? "w-1.5 bg-gold-500/70" : "w-1.5 bg-milk/40"}`} />
              ))}
            </div>
            <span className="mt-5 text-4xl" aria-hidden>{q!.emoji}</span>
            <h2 className="mt-2 font-display text-[1.5rem] font-medium leading-snug text-mocha">{q!.question}</h2>
            <p className="mt-2 text-xs text-muted">{c.pickHint}</p>

            <div className="mt-4 grid w-full grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
              {q!.options.map((o) => {
                const on = a.pick.includes(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(o.id)}
                    className={`flex min-h-[52px] items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-[14px] leading-snug transition-colors ${
                      on ? "border-gold-400 bg-gold-400/20 text-mocha shadow-glow" : "border-milk/40 bg-paper/50 text-mocha hover:border-gold-500/60"
                    }`}
                  >
                    <span className="text-xl" aria-hidden>{o.emoji}</span>
                    <span>{o.label}</span>
                  </button>
                );
              })}
            </div>

            <input
              type="text"
              value={a.text}
              maxLength={200}
              onChange={(e) => onChange(step, { ...a, text: e.target.value })}
              placeholder={q!.placeholder}
              aria-label={q!.placeholder}
              className="field mt-3 w-full text-[16px]"
            />

            <p className="mt-4 min-h-[2.75rem] font-display text-[1.1rem] italic leading-snug text-gold-300" role="status">
              {answered ? q!.reply : ""}
            </p>

            <Button className="mt-2 w-full max-w-xs" disabled={!answered} onClick={() => (last ? onLock() : setStep(step + 1))}>
              {last ? c.lock : c.next}
            </Button>
            {!answered && <p className="mt-3 text-xs text-muted">{c.needPick}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}
