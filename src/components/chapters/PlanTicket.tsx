"use client";

import { motion } from "framer-motion";
import { Pencil } from "lucide-react";
import { copy } from "@/config/copy";
import { displayName } from "@/config/site";
import { barcodeBars } from "@/lib/pass";
import type { Stage } from "@/lib/journey";
import { chosenDate, type Plan } from "@/plan/state";
import { dateLabel, summary } from "@/plan/ticket";
import Countdown from "@/components/ui/Countdown";

export type EditTarget = { stage: Stage; sub?: number };

/** Tấm vé tóm tắt buổi hẹn: cùng chất liệu với vé của trang chính. Có nút Sửa khi `onEdit` được truyền. */
export default function PlanTicket({ plan, onEdit, countdown = false }: { plan: Plan; onEdit?: (t: EditTarget) => void; countdown?: boolean }) {
  const rows = summary(plan);
  const date = chosenDate(plan);
  const bars = barcodeBars(`${date ?? "later"}-${displayName.her()}`);
  const line = (label: string, value: string, muted: boolean, target: EditTarget) => (
    <div key={label} className="flex items-start gap-3 border-b border-milk/20 py-3 last:border-0">
      <div className="min-w-0 flex-1 text-left">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">{label}</p>
        <p className={`mt-0.5 font-display text-[1.08rem] leading-snug ${muted ? "italic text-muted" : "text-mocha"}`}>{value}</p>
      </div>
      {onEdit && (
        <button type="button" onClick={() => onEdit(target)} aria-label={`Sửa: ${label}`} className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-gold-500/40 px-3 py-1.5 text-xs font-semibold text-gold-300 transition hover:bg-champagne/70">
          <Pencil className="h-3 w-3" aria-hidden /> Sửa
        </button>
      )}
    </div>
  );
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className="relative w-full overflow-hidden rounded-3xl border border-gold-400/60 bg-gradient-to-b from-[#2a2038] to-[#12101c] p-6 shadow-glow"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-caramel">{copy.pass.admit}</p>
      <h2 className="gold-text mt-1 animate-shimmer font-display text-[2.2rem] font-semibold italic leading-tight">{copy.pass.title}</h2>
      <p className="mt-2 font-display text-xl text-mocha">{displayName.her()} ♡ {displayName.him()}</p>
      <div className="mt-4">
        {line("Ngày", dateLabel(plan), !date, { stage: "somewhere" })}
        {rows.map((r) => line(r.label, r.value.length ? r.value.join(" · ") : copy.date.unchosen, !r.value.length, { stage: r.stage, sub: r.sub }))}
      </div>
      <div className="relative my-5 border-t border-dashed border-gold-500/50">
        <span className="absolute -left-9 -top-3 h-6 w-6 rounded-full bg-cream" aria-hidden />
        <span className="absolute -right-9 -top-3 h-6 w-6 rounded-full bg-cream" aria-hidden />
      </div>
      <div className="flex h-12 items-stretch justify-center gap-[2px] opacity-90" aria-hidden>
        {bars.map((w, i) => (
          <span key={i} className={i % 2 ? "bg-transparent" : "bg-mocha"} style={{ width: w * 1.6 }} />
        ))}
      </div>
      {countdown && date && (
        <div className="mt-5">
          <Countdown date={date} />
        </div>
      )}
    </motion.article>
  );
}
