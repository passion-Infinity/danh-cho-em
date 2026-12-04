"use client";

import { motion } from "framer-motion";
import { siteConfig, displayName } from "@/config/site";
import { copy } from "@/config/copy";
import { formatLong, type ISODate } from "@/lib/date";
import { barcodeBars } from "@/lib/pass";
import Countdown from "@/components/ui/Countdown";

/** The VIP birthday date ticket, shared by the "ticket" stage and the confirmation screen. */
export default function TicketCard({ date }: { date: ISODate }) {
  const s = siteConfig.secret;
  const bars = barcodeBars(`${date}-${displayName.her()}`);
  const rows = [
    [copy.pass.when, `${formatLong(date)} · ${siteConfig.startTime}`],
    [copy.pass.where, s.place],
    [copy.pass.dress, s.dressCode],
    [copy.pass.pickup, s.pickup],
  ];
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className="relative w-full overflow-hidden rounded-3xl border border-gold-400/60 bg-gradient-to-b from-[#2a2038] to-[#12101c] p-6 shadow-glow"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-caramel">{copy.pass.admit}</p>
      <h1 className="gold-text mt-1 animate-shimmer font-display text-4xl font-semibold italic leading-tight">{copy.pass.title}</h1>
      <p className="mt-3 font-display text-xl text-mocha">{displayName.her()} ♡ {displayName.him()}</p>
      <dl className="mt-5 space-y-3 text-left">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">{k}</dt>
            <dd className="font-display text-[1.05rem] leading-snug text-mocha">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="relative my-5 border-t border-dashed border-gold-500/50">
        <span className="absolute -left-9 -top-3 h-6 w-6 rounded-full bg-cream" aria-hidden />
        <span className="absolute -right-9 -top-3 h-6 w-6 rounded-full bg-cream" aria-hidden />
      </div>
      <div className="flex h-14 items-stretch justify-center gap-[2px] opacity-90" aria-hidden>
        {bars.map((w, i) => (
          <span key={i} className={i % 2 ? "bg-transparent" : "bg-mocha"} style={{ width: w * 1.6 }} />
        ))}
      </div>
      <div className="mt-5">
        <Countdown date={date} />
      </div>
    </motion.article>
  );
}
