"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Copy, Download } from "lucide-react";
import { siteConfig, displayName } from "@/config/site";
import { copy } from "@/config/copy";
import { formatLong, type ISODate } from "@/lib/date";
import { barcodeBars, downloadPassPNG } from "@/lib/pass";
import { downloadICS } from "@/lib/ics";
import Button from "@/components/ui/Button";
import Countdown from "@/components/ui/Countdown";
import Celebration from "@/components/ui/Celebration";
import Stage from "@/components/ui/Stage";
import ChibiCouple from "@/components/ui/Chibi";

/** Clipboard API first, then the old selection trick for in-app browsers (Zalo, Messenger). */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function Pass({ date, storageFailed, hostNote }: { date: ISODate; storageFailed?: boolean; hostNote?: string }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const s = siteConfig.secret;
  const bars = barcodeBars(`${date}-${displayName.her()}`);
  const rows = [
    [copy.pass.when, `${formatLong(date)} · ${siteConfig.startTime}`],
    [copy.pass.where, s.place],
    [copy.pass.dress, s.dressCode],
    [copy.pass.pickup, s.pickup],
  ];
  return (
    <Stage label="Đã chốt kèo">
      <Celebration trigger={1} />
      <h1 className="font-display text-[1.9rem] font-medium italic leading-tight text-mocha">{copy.pass.done}</h1>
      <p className="mb-6 mt-2 text-[15px] text-gold-300">{copy.pass.doneSub}</p>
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

      <ChibiCouple className="mt-5 w-40" />
      <p className="mt-2 max-w-xs font-display text-lg italic text-gold-300">{copy.pass.closing}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Button
          onClick={async () => setCopied((await copyText(copy.pass.reply)) ? "ok" : "fail")}
        >
          <Copy className="h-4 w-4" aria-hidden /> {copy.pass.copyMsg}
        </Button>
        <Button
          variant="soft"
          onClick={() => {
            downloadPassPNG(date);
            setSaved(true);
          }}
        >
          <Download className="h-4 w-4" aria-hidden /> {copy.pass.download}
        </Button>
        <Button variant="ghost" onClick={() => downloadICS(date)}>
          <CalendarPlus className="h-4 w-4" aria-hidden /> {copy.pass.calendar}
        </Button>
      </div>
      <p className="mt-3 min-h-[1.25rem] text-xs text-muted" role="status">{copied === "ok" ? copy.pass.copied : copied === "fail" ? `${copy.pass.copyFail} “${copy.pass.reply}”` : saved ? copy.pass.saved : ""}</p>
      {storageFailed && <p className="mt-2 text-xs text-gold-300">{copy.pass.storageWarning}</p>}
      {hostNote && <p className="mt-4 rounded-full border border-milk/40 px-3 py-1 text-xs text-muted">{hostNote}</p>}
    </Stage>
  );
}
