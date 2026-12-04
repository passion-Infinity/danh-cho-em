"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

export type DetailsResult = { foods: string[]; mood: string; winter: string[]; joy: string; gifts: string[]; giftNote: string; note: string };

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-[44px] rounded-full border px-4 text-sm transition ${
        on ? "border-gold-400 bg-gold-400/20 text-gold-300 shadow-glow" : "border-milk/40 bg-paper/50 text-mocha hover:bg-paper"
      }`}
    >
      {children}
    </button>
  );
}

export default function Details({ onSubmit }: { onSubmit: (r: DetailsResult) => void }) {
  const [foods, setFoods] = useState<string[]>([]);
  const [mood, setMood] = useState("");
  const [winter, setWinter] = useState<string[]>([]);
  const [joy, setJoy] = useState("");
  const [gifts, setGifts] = useState<string[]>([]);
  const [giftNote, setGiftNote] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [i, setI] = useState(0);
  const d = copy.details;

  useEffect(() => {
    if (!sending) return;
    if (i >= copy.processing.length - 1) {
      const t = window.setTimeout(() => onSubmit({ foods, mood, winter, joy, gifts, giftNote, note }), 700);
      return () => clearTimeout(t);
    }
    const t = window.setTimeout(() => setI((n) => n + 1), 850);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sending, i]);

  const toggle = (id: string) =>
    setFoods((f) => (f.includes(id) ? f.filter((x) => x !== id) : f.length >= 3 ? f : [...f, id]));

  if (sending) {
    return (
      <Stage label="Đang xử lý">
        <div className="text-5xl" aria-hidden>🚗</div>
        <AnimatePresence mode="wait">
          <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 font-display text-2xl italic text-gold-300" role="status">
            {copy.processing[i]}
          </motion.p>
        </AnimatePresence>
      </Stage>
    );
  }

  return (
    <Stage label="Lên đồ">
      <Eyebrow>{d.eyebrow}</Eyebrow>
      <Title>{d.title}</Title>
      <p className="mt-3 text-[15px] text-muted">{d.sub}</p>
      <div className="card-surface mt-7 w-full space-y-6 p-5 text-left">
        <fieldset>
          <legend className="mb-1 font-display text-lg text-mocha">{d.food}</legend>
          <p className="mb-3 text-xs text-muted">{d.foodHint}</p>
          <div className="flex flex-wrap gap-2">
            {siteConfig.foods.map((f) => (
              <Chip key={f.id} on={foods.includes(f.id)} onClick={() => toggle(f.id)}>
                {f.emoji} {f.label}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-display text-lg text-mocha">{d.mood}</legend>
          <div className="flex flex-wrap gap-2">
            {siteConfig.moods.map((m) => (
              <Chip key={m.id} on={mood === m.id} onClick={() => setMood(mood === m.id ? "" : m.id)}>
                {m.emoji} {m.label}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1 font-display text-lg text-mocha">{d.winter}</legend>
          <p className="mb-3 text-xs text-muted">{d.winterHint}</p>
          <div className="flex flex-wrap gap-2">
            {siteConfig.winter.map((w) => (
              <Chip key={w.id} on={winter.includes(w.id)} onClick={() => setWinter((a) => (a.includes(w.id) ? a.filter((x) => x !== w.id) : a.length >= 4 ? a : [...a, w.id]))}>
                {w.emoji} {w.label}
              </Chip>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="joy" className="mb-2 block font-display text-lg text-mocha">{d.joy}</label>
          <textarea id="joy" rows={2} value={joy} onChange={(e) => setJoy(e.target.value)} placeholder={d.joyPlaceholder} className="field resize-none" />
        </div>
        <fieldset>
          <legend className="mb-1 font-display text-lg text-mocha">{d.gift}</legend>
          <p className="mb-3 text-xs text-muted">{d.giftHint}</p>
          <div className="flex flex-wrap gap-2">
            {siteConfig.gifts.map((g) => (
              <Chip key={g.id} on={gifts.includes(g.id)} onClick={() => setGifts((a) => (a.includes(g.id) ? a.filter((x) => x !== g.id) : a.length >= 4 ? a : [...a, g.id]))}>
                {g.emoji} {g.label}
              </Chip>
            ))}
          </div>
          <label htmlFor="giftNote" className="sr-only">{d.giftNote}</label>
          <input id="giftNote" value={giftNote} onChange={(e) => setGiftNote(e.target.value)} placeholder={d.giftNote} className="field mt-3" />
        </fieldset>
        <div>
          <label htmlFor="note" className="mb-2 block font-display text-lg text-mocha">{d.note}</label>
          <textarea id="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={d.notePlaceholder} className="field resize-none" />
        </div>
      </div>
      <Button className="mt-6" onClick={() => setSending(true)}>{d.send}</Button>
    </Stage>
  );
}
