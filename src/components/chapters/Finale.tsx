"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { copy } from "@/config/copy";
import { displayName } from "@/config/site";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import Stage, { Eyebrow } from "@/components/ui/Stage";

/** Chương 6, phần 2: lá thư cuối hiện dần và lời mời. */
export default function Finale({ onYes, onOther }: { onYes: () => void; onOther: () => void }) {
  const reduce = useReducedMotion();
  const c = copy.date;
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
    <Stage label="Một điều cuối cùng">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[26rem] overflow-hidden">
        <Photo name="backdrop" position="50% 30%" className="h-full w-full opacity-[0.18] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <Eyebrow>{c.finaleKicker}</Eyebrow>
      <Heart className="mb-5 h-5 w-5 text-gold-400" strokeWidth={1.5} aria-hidden />

      <button type="button" onClick={() => setShown(total)} disabled={all} aria-label={c.skipLetter} className="w-full space-y-3 disabled:cursor-default" aria-live="polite">
        {c.letter.map((l, i) => (
          <motion.p
            key={l}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 10 }}
            transition={{ duration: reduce ? 0 : 0.9 }}
            className={`font-display leading-relaxed text-mocha ${i === total - 1 ? "pt-3 text-[1.5rem] italic text-gold-300" : "text-[1.2rem]"}`}
          >
            {l}
          </motion.p>
        ))}
      </button>

      <motion.div initial={false} animate={{ opacity: all ? 1 : 0, y: all ? 0 : 10 }} className="mt-9 flex flex-col items-center gap-2" style={{ pointerEvents: all ? "auto" : "none" }} aria-hidden={!all}>
        <p className="font-script text-3xl text-gold-300">{displayName.sign()}</p>
        <Button className="mt-2 px-9" onClick={onYes} tabIndex={all ? 0 : -1}>
          {c.yes}
        </Button>
        <Button variant="ghost" className="border-transparent" onClick={onOther} tabIndex={all ? 0 : -1}>{c.other}</Button>
      </motion.div>
    </Stage>
  );
}
