"use client";

import { ArrowRight } from "lucide-react";
import { copy } from "@/config/copy";
import { formatLong } from "@/lib/date";
import { music } from "@/lib/music";
import { DEFAULT_DATE, DEFAULT_TIME, PLACES } from "@/plan/options";
import { deferredPlaces, type Plan } from "@/plan/state";
import Button from "@/components/ui/Button";
import Chip, { OtherField } from "@/components/ui/Chip";
import DodgeButton from "@/components/ui/DodgeButton";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

/** Chương 5: nơi em muốn đến và ngày hẹn (không ép chốt ngày). */
export default function Somewhere({ plan, onPlan, onNext, editing }: { plan: Plan; onPlan: (p: Partial<Plan>) => void; onNext: () => void; editing: boolean }) {
  const c = copy.somewhere;
  const toggle = (id: string) => {
    music.sparkle();
    onPlan({ places: plan.places.includes(id) ? plan.places.filter((x) => x !== id) : [...plan.places, id] });
  };
  return (
    <Stage label="Một nơi có em" top>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mx-auto mb-4 mt-1.5 max-w-xs text-[14px] text-muted">{c.sub}</p>
      <div className="grid w-full grid-cols-4 gap-2 text-left">
        {PLACES.map((o, i) => (
          <Chip key={o.id} i={i} opt={o} on={plan.places.includes(o.id)} onClick={() => toggle(o.id)} />
        ))}
      </div>
      {deferredPlaces(plan).length > 0 && (
        <p role="note" className="mt-4 rounded-2xl border border-gold-500/40 bg-gold-500/10 px-4 py-3 text-left text-[13.5px] leading-relaxed text-gold-300">{c.deferNote}</p>
      )}
      {plan.places.includes("wishlist") && <OtherField value={plan.placesOther} onChange={(v) => onPlan({ placesOther: v })} placeholder="Điều em muốn thử cùng anh…" />}

      <h2 className="mt-3 font-display text-xl text-mocha">{c.dateTitle}</h2>
      <p className="mx-auto mb-2 mt-0.5 max-w-xs text-[13px] text-muted">{c.dateSub}</p>
      <div className="w-full rounded-2xl border border-gold-400 bg-gold-500/15 px-4 py-2.5 text-left">
        <span className="block font-display text-lg leading-tight text-gold-300">{formatLong(DEFAULT_DATE)}</span>
        <span className="block text-[13px] text-muted">Anh hẹn được từ {DEFAULT_TIME} tối</span>
      </div>
      <div className="mt-0 w-full">
        <DodgeButton teases={c.dodgeTeases} gone={c.dodgeGone}>{c.dodgeOther}</DodgeButton>
        <DodgeButton teases={c.dodgeTeases} gone={c.dodgeGone}>{c.dodgeLater}</DodgeButton>
      </div>
      <Button className="mt-2" onClick={onNext}>
        {editing ? "Xong, về buổi hẹn" : c.next} <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </Stage>
  );
}
