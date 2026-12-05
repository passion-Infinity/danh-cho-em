"use client";

import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { copy } from "@/config/copy";
import { siteConfig } from "@/config/site";
import { formatLong, todayInTimezone } from "@/lib/date";
import { music } from "@/lib/music";
import { DEFAULT_DATE, DEFAULT_TIME, MAX_DATE, PLACES } from "@/plan/options";
import { deferredPlaces, type DateChoice, type Plan } from "@/plan/state";
import Button from "@/components/ui/Button";
import Chip, { OtherField } from "@/components/ui/Chip";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

/** Chương 5: nơi em muốn đến và ngày hẹn (không ép chốt ngày). */
export default function Somewhere({ plan, onPlan, onNext, editing }: { plan: Plan; onPlan: (p: Partial<Plan>) => void; onNext: () => void; editing: boolean }) {
  const c = copy.somewhere;
  const today = useMemo(() => todayInTimezone(siteConfig.timezone), []);
  const cards: { id: DateChoice; title: string; sub: string }[] = [
    { id: "default", title: formatLong(DEFAULT_DATE), sub: `Anh hẹn được từ ${DEFAULT_TIME} tối` },
    { id: "custom", title: "Em chọn ngày khác", sub: "Ngày nào em rảnh, anh cũng rảnh" },
    { id: "later", title: "Để em quyết định sau", sub: "Không vội, cứ từ từ" },
  ];
  const toggle = (id: string) => {
    music.sparkle();
    onPlan({ places: plan.places.includes(id) ? plan.places.filter((x) => x !== id) : [...plan.places, id] });
  };
  return (
    <Stage label="Một nơi có em" top>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mx-auto mb-5 mt-2 max-w-xs text-[15px] text-muted">{c.sub}</p>
      <div className="grid w-full grid-cols-2 gap-3 text-left">
        {PLACES.map((o) => (
          <Chip key={o.id} opt={o} on={plan.places.includes(o.id)} onClick={() => toggle(o.id)} />
        ))}
      </div>
      {deferredPlaces(plan).length > 0 && (
        <p role="note" className="mt-4 rounded-2xl border border-gold-500/40 bg-gold-500/10 px-4 py-3 text-left text-[13.5px] leading-relaxed text-gold-300">{c.deferNote}</p>
      )}
      {plan.places.includes("wishlist") && <OtherField value={plan.placesOther} onChange={(v) => onPlan({ placesOther: v })} placeholder="Điều em muốn thử cùng anh…" />}

      <h2 className="mt-10 font-display text-2xl text-mocha">{c.dateTitle}</h2>
      <p className="mx-auto mb-4 mt-1 max-w-xs text-[14px] text-muted">{c.dateSub}</p>
      <div role="radiogroup" aria-label="Chọn ngày" className="w-full space-y-2.5 text-left">
        {cards.map((k) => {
          const on = plan.dateChoice === k.id;
          return (
            <button
              key={k.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onPlan({ dateChoice: k.id })}
              className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 transition ${on ? "border-gold-400 bg-gold-500/15" : "border-milk/40 bg-paper/60 hover:border-gold-500/50"}`}
            >
              <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${on ? "border-gold-300 bg-gold-400" : "border-muted/60"}`} />
              <span>
                <span className={`block font-display text-lg leading-tight ${on ? "text-gold-300" : "text-mocha"}`}>{k.title}</span>
                <span className="block text-[13px] text-muted">{k.sub}</span>
              </span>
            </button>
          );
        })}
      </div>
      {plan.dateChoice === "custom" && (
        <div className="mt-3 w-full text-left">
          <label htmlFor="date-pick" className="mb-1.5 block text-[13px] font-semibold text-caramel">{c.customLabel}</label>
          <input id="date-pick" type="date" min={today} max={MAX_DATE} value={plan.customDate} onChange={(e) => onPlan({ customDate: e.target.value })} className="field [color-scheme:dark]" />
          {!plan.customDate && <p className="mt-1.5 text-[13px] text-muted">{c.customHint}</p>}
        </div>
      )}
      <Button className="mt-8" onClick={onNext}>
        {editing ? "Xong, về buổi hẹn" : c.next} <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </Stage>
  );
}
