"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { copy } from "@/config/copy";
import { displayName } from "@/config/site";
import { composeStory } from "@/plan/story";
import type { Plan } from "@/plan/state";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import Stage, { Eyebrow } from "@/components/ui/Stage";

/** Chương 6, phần 2: câu chuyện ghép từ lựa chọn của em, rồi lá thư và lời mời cuối. */
export default function Finale({ plan, onYes, onOther }: { plan: Plan; onYes: () => void; onOther: () => void }) {
  const reduce = useReducedMotion();
  const c = copy.date;
  const story = useMemo(() => composeStory(plan), [plan]);
  const total = c.letter.length;
  const [shown, setShown] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce) return setShown(total);
    setShown(0);
    const t = c.letter.map((_, i) => window.setTimeout(() => setShown(i + 1), 900 + i * 1700));
    return () => t.forEach(clearTimeout);
  }, [reduce, total, c.letter]);

  const all = shown >= total;
  return (
    <Stage label="Một điều cuối cùng" top>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[26rem] overflow-hidden">
        <Photo name="backdrop" position="50% 30%" className="h-full w-full opacity-[0.18] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <Eyebrow>{c.storyKicker}</Eyebrow>
      <motion.section initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} aria-label="Câu chuyện của ngày hôm đó" className="paper-card w-full rounded-2xl px-6 py-7 text-left">
        <p className="font-display text-[1.2rem] italic leading-relaxed">{story.opening}</p>
        <div className="mt-4 space-y-4">
          {story.modules.map((m) => (
            <div key={m.id}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8a6a3a]">{m.title}</p>
              <p className="mt-1 font-display text-[1.05rem] leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 font-script text-2xl text-[#7a2a4a]">{story.closing}</p>
      </motion.section>

      <button type="button" onClick={() => setShown(total)} disabled={all} aria-label={c.skipLetter} className="mt-8 w-full space-y-3 disabled:cursor-default" aria-live="polite">
        {c.letter.map((l, i) => (
          <motion.p
            key={l}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 10 }}
            transition={{ duration: reduce ? 0 : 0.9 }}
            className={`font-display leading-relaxed text-mocha ${i === total - 1 ? "pt-2 text-[1.4rem] italic text-gold-300" : "text-[1.12rem]"}`}
          >
            {l}
          </motion.p>
        ))}
      </button>

      <motion.div initial={false} animate={{ opacity: all ? 1 : 0, y: all ? 0 : 10 }} className="mt-8 flex flex-col items-center gap-2" style={{ pointerEvents: all ? "auto" : "none" }} aria-hidden={!all}>
        <p className="font-script text-3xl text-gold-300">{displayName.sign()}</p>
        <Button className="mt-2 px-9" onClick={onYes} tabIndex={all ? 0 : -1}>
          {c.yes} <Heart className="h-4 w-4" aria-hidden />
        </Button>
        <Button variant="ghost" className="border-transparent" onClick={onOther} tabIndex={all ? 0 : -1}>{c.other}</Button>
      </motion.div>
    </Stage>
  );
}
