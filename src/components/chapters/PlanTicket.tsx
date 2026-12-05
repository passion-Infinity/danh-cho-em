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
export default function PlanTicket({ plan, onEdit, countdown = false, stamp = false, dateOnly = false }: { plan: Plan; onEdit?: (t: EditTarget) => void; countdown?: boolean; stamp?: boolean; dateOnly?: boolean }) {
  const rows = summary(plan);
  const date = chosenDate(plan);
  const bars = barcodeBars(`${date ?? "later"}-${displayName.her()}`);
  const line = (label: string, value: string, muted: boolean, target: EditTarget, i: number) => (
    <motion.div key={label} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.09 }} className={`flex items-start gap-3 border-b border-milk/20 py-1.5 last:border-0 ${onEdit ? "" : i === 0 ? "col-span-2" : ""}`}>
      <div className="min-w-0 flex-1 text-left">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">{label}</p>
        <p className={`mt-0.5 font-display text-[1rem] leading-snug ${muted ? "italic text-muted" : "text-mocha"}`}>{value}</p>
      </div>
      {onEdit && (
        <button type="button" onClick={() => onEdit(target)} aria-label={`Sửa: ${label}`} className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-gold-500/40 px-2.5 py-1 text-xs font-semibold text-gold-300 transition hover:bg-champagne/70">
          <Pencil className="h-3 w-3" aria-hidden /> Sửa
        </button>
      )}
    </motion.div>
  );
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className="relative w-full overflow-hidden rounded-3xl border border-gold-400/60 bg-gradient-to-b from-[#2a2038] to-[#12101c] px-5 py-4 shadow-glow"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-3xl mix-blend-screen"
        style={{ backgroundImage: "linear-gradient(115deg, transparent 30%, rgba(246,182,198,0.16) 42%, rgba(246,221,165,0.22) 50%, rgba(160,200,255,0.16) 58%, transparent 70%)", backgroundSize: "300% 100%", animation: "holo 6s ease-in-out infinite" }}
      />
      {stamp && (
        <motion.div
          aria-hidden
          initial={{ scale: 2.6, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: -14 }}
          transition={{ type: "spring", stiffness: 220, damping: 14, delay: 2.2 }}
          className="pointer-events-none absolute right-4 top-[4.7rem] z-20 grid h-[3.5rem] w-[3.5rem] place-items-center rounded-full border-2 border-[#d4506d] text-center font-display text-[0.55rem] font-bold uppercase leading-tight tracking-wide text-[#e9708a] shadow-[0_0_18px_rgba(212,80,109,0.45)]"
        >
          Em<br />đồng ý<br />♡
        </motion.div>
      )}
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-caramel">{copy.pass.admit}</p>
      <h2 className="gold-text mt-0.5 animate-shimmer font-display text-[1.8rem] font-semibold italic leading-tight">{copy.pass.title}</h2>
      <p className="mt-1 font-display text-lg text-mocha">{displayName.her()} ♡ {displayName.him()}</p>
      <div className={`mt-2 ${onEdit ? "" : "grid grid-cols-2 gap-x-4"}`}>
        {line("Ngày", dateLabel(plan), !date, { stage: "somewhere" }, 0)}
        {dateOnly && <p className="pt-3 font-display text-[1.05rem] italic leading-snug text-gold-300">{copy.pass.rest}</p>}
        {!dateOnly && rows.map((r, i) => line(r.label, r.value.length ? r.value.join(" · ") : copy.date.unchosen, !r.value.length, { stage: r.stage, sub: r.sub }, i + 1))}
      </div>
      <div className="relative my-3 border-t border-dashed border-gold-500/50">
        <span className="absolute -left-9 -top-3 h-6 w-6 rounded-full bg-cream" aria-hidden />
        <span className="absolute -right-9 -top-3 h-6 w-6 rounded-full bg-cream" aria-hidden />
      </div>
      <div className={`${onEdit || countdown ? "hidden" : "flex"} h-9 items-stretch justify-center gap-[2px] opacity-90`} aria-hidden>
        {bars.map((w, i) => (
          <span key={i} className={i % 2 ? "bg-transparent" : "bg-mocha"} style={{ width: w * 1.6 }} />
        ))}
      </div>
      {countdown && date && (
        <div className="mt-3">
          <Countdown date={date} />
        </div>
      )}
    </motion.article>
  );
}
