"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { copy } from "@/config/copy";
import { DRINKS, FOODS, GIFTS, MOODS, type Opt } from "@/plan/options";
import type { Plan } from "@/plan/state";
import { music } from "@/lib/music";
import Button from "@/components/ui/Button";
import Chip, { OtherField } from "@/components/ui/Chip";
import Photo from "@/components/ui/Photo";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

type Key = "food" | "drink" | "gift" | "mood";
const LISTS: Record<Key, Opt[]> = { food: FOODS, drink: DRINKS, gift: GIFTS, mood: MOODS };
const ORDER: Key[] = ["food", "drink", "gift", "mood"];
const OTHER: Partial<Record<Key, { field: "foodOther" | "drinkOther" | "giftOther"; ph: string }>> = {
  food: { field: "foodOther", ph: "Em muốn ăn món gì khác?" },
  drink: { field: "drinkOther", ph: "Em muốn uống gì khác?" },
  gift: { field: "giftOther", ph: "Em thích điều gì khác?" },
};

/**
 * Chương 3: bốn nhóm lựa chọn, mỗi lần chỉ một nhóm để khỏi rối.
 * `only` = đang sửa từ trang tóm tắt: chỉ hiện đúng nhóm đó.
 */
export default function Choices({
  plan, onPlan, onNext, only, startAt = 0,
}: { plan: Plan; onPlan: (p: Partial<Plan>) => void; onNext: () => void; only?: number; startAt?: number }) {
  const c = copy.choices;
  const [step, setStep] = useState(only ?? startAt);
  const key = ORDER[step];
  const meta = c.steps[step];
  const last = step === ORDER.length - 1;
  const other = OTHER[key];

  const toggle = (id: string) => {
    music.sparkle();
    const cur = plan[key];
    onPlan({ [key]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] } as Partial<Plan>);
  };
  const showOther = !!other && plan[key].includes("other");

  return (
    <Stage label="Em thích gì" top>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      {only === undefined && (
        <div className="mb-4 flex gap-1.5" aria-label={`Nhóm ${step + 1}/${ORDER.length}`}>
          {ORDER.map((k, i) => (
            <span key={k} className={`h-1.5 rounded-full transition-all ${i === step ? "w-8 bg-gold-400" : i < step ? "w-4 bg-gold-500/70" : "w-4 bg-milk/40"}`} />
          ))}
        </div>
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="w-full">
          {step === 0 && only === undefined && <p className="mx-auto mb-5 max-w-sm font-display text-[1.05rem] leading-relaxed text-mocha">{c.lead}</p>}
          {key === "food" && (
            <div className="mx-auto mb-4 w-28 -rotate-2 rounded-sm bg-[#f7efe0] p-1.5 pb-4 shadow-lift">
              <Photo name="dinner" position="50% 45%" className="aspect-[4/5] rounded-[2px]" />
            </div>
          )}
          <Title className="!text-[1.7rem]">{meta.title}</Title>
          <p className="mx-auto mb-5 mt-2 max-w-xs text-[14px] text-muted">{meta.sub}</p>
          <div className="grid w-full grid-cols-1 gap-2.5 text-left min-[380px]:grid-cols-2">
            {LISTS[key].map((o) => (
              <Chip key={o.id} opt={o} on={plan[key].includes(o.id)} onClick={() => toggle(o.id)} />
            ))}
          </div>
          {showOther && other && <OtherField value={plan[other.field]} onChange={(v) => onPlan({ [other.field]: v } as Partial<Plan>)} placeholder={other.ph} />}
          {key === "mood" && <OtherField value={plan.moodOther} onChange={(v) => onPlan({ moodOther: v })} placeholder={c.moodOther} />}
        </motion.div>
      </AnimatePresence>
      <p className="mt-5 text-xs text-muted">{c.skip}</p>
      <div className="mt-4 flex items-center gap-3">
        {only === undefined && step > 0 && (
          <Button variant="ghost" onClick={() => setStep(step - 1)}>Trước</Button>
        )}
        <Button onClick={() => (only !== undefined || last ? onNext() : setStep(step + 1))}>
          {only !== undefined ? "Xong, về buổi hẹn" : last ? c.last : c.next} <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
    </Stage>
  );
}
