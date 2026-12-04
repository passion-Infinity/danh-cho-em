"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { music } from "@/lib/music";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

type Answer = { pick: string[]; note: string; done: boolean };

export default function BlindBoxes({
  answers,
  order,
  onOpen,
  onSave,
  onDone,
}: {
  answers: Answer[];
  /** boxes in the order she first opened them */
  order: number[];
  onOpen: (i: number) => void;
  onSave: (i: number, pick: string[], note: string) => void;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [shaking, setShaking] = useState<number | null>(null);
  const [pick, setPick] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [burst, setBurst] = useState(0);
  const doneCount = answers.filter((a) => a.done).length;
  const c = copy.boxes;

  const open = (i: number) => {
    if (shaking !== null || active === i) return;
    setShaking(i);
    try {
      navigator.vibrate?.([20, 30, 20]);
    } catch {
      /* ignore */
    }
    window.setTimeout(
      () => {
        setShaking(null);
        setActive(i);
        setPick(answers[i].pick);
        setNote(answers[i].note);
        onOpen(i);
        music.sparkle();
      },
      reduce ? 50 : 650,
    );
  };

  const save = () => {
    if (active === null) return;
    onSave(active, pick, note.trim());
    setBurst((b) => b + 1);
    music.sparkle();
    setActive(null);
  };

  const box = active !== null ? siteConfig.boxes[active] : null;

  return (
    <Stage label="Hộp quà">
      <Celebration trigger={burst} fireworks={false} />
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mt-3 text-[15px] text-muted">{c.sub}</p>

      <div className="mt-8 grid w-full grid-cols-3 gap-3">
        {siteConfig.boxes.map((b, i) => {
          const done = answers[i].done;
          return (
            <div key={b.id} className="flex flex-col items-center">
              <motion.button
                type="button"
                onClick={() => open(i)}
                aria-label={done ? `${b.title}: đã trả lời, chạm để sửa` : `Mở hộp quà: ${b.title}`}
                animate={
                  shaking === i && !reduce
                    ? { rotate: [0, -12, 12, -10, 10, -4, 0], scale: [1, 1.08, 1.12] }
                    : active === i
                      ? { scale: 1.06 }
                      : { scale: 1 }
                }
                transition={{ duration: 0.65 }}
                className={`relative flex aspect-square w-full items-center justify-center rounded-2xl border bg-gradient-to-b from-[#3a2e50] to-[#1d1727] text-4xl shadow-soft ${
                  active === i ? "border-gold-300 shadow-glow" : "border-gold-500/40"
                }`}
              >
                <span aria-hidden>{done ? b.emoji : "🎁"}</span>
                {done && <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold-400 text-xs font-bold text-night-900">✓</span>}
              </motion.button>
              <p className="mt-2 min-h-[2.5rem] text-[11px] font-semibold leading-tight text-gold-300">{done ? b.title : c.tap}</p>
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {box && active !== null && (
          <motion.div
            key={box.id}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            className="card-surface mt-3 w-full space-y-4 p-5 text-left"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">
                {box.emoji} {box.title}
              </p>
              <p className="mt-1 font-display text-xl leading-snug text-mocha">{box.question}</p>
              <p className="mt-1 text-xs text-muted">{c.pickHint}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {box.options.map((o) => {
                const on = pick.includes(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPick((p) => (p.includes(o.id) ? p.filter((x) => x !== o.id) : p.length >= 3 ? p : [...p, o.id]))}
                    className={`min-h-[44px] rounded-full border px-4 text-sm transition ${
                      on ? "border-gold-400 bg-gold-400/20 text-gold-300 shadow-glow" : "border-milk/40 bg-paper/50 text-mocha hover:bg-paper"
                    }`}
                  >
                    {o.emoji} {o.label}
                  </button>
                );
              })}
            </div>
            <label htmlFor="box-note" className="sr-only">{box.question}</label>
            <input id="box-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder={box.placeholder} className="field" />
            <Button className="w-full" onClick={save}>{c.save}</Button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 w-full space-y-2 text-left" aria-live="polite">
        {order
          .filter((i) => answers[i].done && active !== i)
          .map((i) => (
            <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-milk/30 bg-paper/40 px-4 py-3 text-sm text-muted">
              <span className="mr-1" aria-hidden>{siteConfig.boxes[i].emoji}</span>
              {siteConfig.boxes[i].reply}
            </motion.p>
          ))}
      </div>

      {doneCount < 3 ? (
        <p className="mt-5 text-xs text-muted">{c.left(3 - doneCount)}</p>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5">
          <p className="mx-auto mb-4 max-w-xs text-sm text-muted">{c.done}</p>
          <Button onClick={onDone}>{c.next}</Button>
        </motion.div>
      )}
    </Stage>
  );
}
