"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { copy } from "@/config/copy";
import { siteConfig, type GameQuestion } from "@/config/site";
import type { GameAnswer } from "@/lib/journey";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

type Props = {
  answers: GameAnswer[];
  onChange: (i: number, a: GameAnswer) => void;
  /** Called once, when she locks her answers (this is where the silent send starts). */
  onLock: () => void;
};

/** Chặng 3: ba câu anh hỏi riêng em. Nothing on screen hints her answers are sent. */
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
    const has = a.pick.includes(id);
    const pick = has ? a.pick.filter((x) => x !== id) : [...a.pick, id].slice(-2);
    onChange(step, { ...a, pick });
  };

  return (
    <Stage label="Ba điều anh muốn hỏi">
      <AnimatePresence mode="wait" initial={false}>
        {step < 0 ? (
          <motion.div key="intro" exit={{ opacity: 0, x: -slide }} className="flex w-full flex-col items-center">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Title>{c.title}</Title>
            <p className="mx-auto mt-5 max-w-sm font-display text-[1.15rem] leading-relaxed text-mocha">{c.intro}</p>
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
            <div className="w-full" aria-label={c.step(step + 1, qs.length)}>
              <div className="h-px w-full bg-milk" aria-hidden>
                <motion.div className="h-px bg-gold-500" initial={false} animate={{ width: `${((step + 1) / qs.length) * 100}%` }} transition={{ duration: 0.5 }} />
              </div>
              <p className="mt-2 text-right text-[11px] tracking-[0.2em] text-caramel">{c.step(step + 1, qs.length)}</p>
            </div>
            <h2 className="mt-6 font-display text-[1.55rem] font-medium leading-snug text-mocha">{q!.question}</h2>
            <p className="mt-2 text-xs text-muted">{c.pickHint}</p>

            <div className="mt-5 grid w-full grid-cols-1 gap-2.5">
              {q!.options.map((o) => {
                const on = a.pick.includes(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(o.id)}
                    className={`min-h-[52px] rounded-xl border px-4 py-3 text-left text-[15px] leading-snug transition-colors ${
                      on ? "border-gold-400 bg-champagne text-mocha shadow-soft" : "border-milk bg-paper text-mocha hover:border-gold-400"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span>{o.label}</span>
                      <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full transition-colors ${on ? "bg-wine" : "bg-transparent"}`} />
                    </span>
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

            <p className="mt-4 min-h-[3.5rem] font-display text-[1.05rem] italic leading-snug text-caramel" role="status">
              {answered ? q!.reply : ""}
            </p>

            <Button variant={last ? "wine" : "primary"} className="mt-2 w-full max-w-xs" disabled={!answered} onClick={() => (last ? onLock() : setStep(step + 1))}>
              {last ? c.lock : c.next}
            </Button>
            {!answered && <p className="mt-3 text-xs text-muted">{c.needPick}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}
