"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarPlus, Copy, Download } from "lucide-react";
import { copy } from "@/config/copy";
import { displayName, siteConfig } from "@/config/site";
import { formatLong } from "@/lib/date";
import { downloadICS } from "@/lib/ics";
import { downloadPassPNG } from "@/lib/pass";
import Button from "@/components/ui/Button";
import Countdown from "@/components/ui/Countdown";
import GoldDust from "@/components/ui/GoldDust";
import Stage, { Eyebrow } from "@/components/ui/Stage";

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

/** Round "DÀNH RIÊNG CHO HUÊ" seal stamped on the ticket. */
function RoundStamp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <path id="stampring" d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
      </defs>
      <g fill="none" stroke="#8b2635" strokeOpacity="0.7">
        <circle cx="60" cy="60" r="55" strokeWidth="1.6" />
        <circle cx="60" cy="60" r="28" strokeWidth="1" />
      </g>
      <text fill="#8b2635" fillOpacity="0.8" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        <textPath href="#stampring" textLength="246" lengthAdjust="spacing">{copy.ticket.stamp} ·</textPath>
      </text>
      <path d="M60 46l4 9.5 10.2.8-7.8 6.6 2.5 9.9L60 67l-8.9 5.8 2.5-9.9-7.8-6.6 10.2-.8z" fill="#8b2635" fillOpacity="0.75" />
    </svg>
  );
}

type Props = {
  accepted: boolean;
  storageFailed?: boolean;
  onConfirm: () => void;
};

/** Chặng 4: the invitation ticket. Confirming stamps it. */
export default function Ticket({ accepted, storageFailed, onConfirm }: Props) {
  const reduce = useReducedMotion();
  const c = copy.ticket;
  const s = siteConfig.secret;
  const [fresh, setFresh] = useState(false); // stamped just now (animate) vs. restored from storage
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const [saved, setSaved] = useState(false);
  const date = siteConfig.inviteDate;

  const rows: [string, string][] = [
    [c.when, `${formatLong(date)} · ${siteConfig.startTime}`],
    [c.where, s.place],
    [c.dress, s.dressCode],
  ];

  const confirm = () => {
    if (accepted) return;
    setFresh(true);
    try {
      navigator.vibrate?.(40);
    } catch {
      /* ignore */
    }
    onConfirm();
  };

  return (
    <Stage label="Tấm vé hẹn hò">
      <Eyebrow>{c.eyebrow}</Eyebrow>

      <motion.article
        initial={{ opacity: 0, y: reduce ? 0 : 28 }}
        animate={{ opacity: 1, y: fresh && !reduce ? [0, 3, 0] : 0 }}
        transition={{ duration: fresh ? 0.25 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-2 w-full text-left"
      >
        {/* body */}
        <div className="paper relative rounded-t-xl border border-b-0 border-gold-400/60 px-6 pb-6 pt-8 shadow-soft">
          <span className="pointer-events-none absolute inset-2 rounded-lg border border-gold-400/30" aria-hidden />
          <RoundStamp className="pointer-events-none absolute -right-3 -top-5 h-24 w-24 -rotate-[14deg]" />
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-caramel">{c.kicker}</p>
          <h1 className="mt-2 pr-14 font-display text-[1.45rem] font-semibold uppercase leading-snug tracking-[0.06em] text-mocha">
            {c.title.replace("Huê", displayName.her())}
          </h1>
          <div className="my-4 h-px w-14 bg-gold-400" aria-hidden />
          <dl className="space-y-3.5">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] font-medium uppercase tracking-[0.25em] text-caramel">{k}</dt>
                <dd className="mt-0.5 font-display text-[1.1rem] leading-snug text-mocha">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* perforation */}
        <div className="relative h-0" aria-hidden>
          <span className="absolute -left-3 -top-3 z-10 h-6 w-6 rounded-full border border-gold-400/60 bg-cream [clip-path:inset(0_0_0_50%)]" />
          <span className="absolute -right-3 -top-3 z-10 h-6 w-6 rounded-full border border-gold-400/60 bg-cream [clip-path:inset(0_50%_0_0)]" />
          <span className="absolute inset-x-5 top-0 border-t border-dashed border-gold-500/60" />
        </div>

        {/* stub */}
        <div className="paper relative flex min-h-[7.5rem] flex-col items-center justify-center rounded-b-xl border border-t-0 border-gold-400/60 px-6 py-6 shadow-soft">
          {accepted ? (
            <motion.div
              initial={fresh && !reduce ? { opacity: 0, scale: 1.9, rotate: -16 } : false}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              className="rounded-md border-2 border-wine px-5 py-2 text-wine"
              style={{ boxShadow: "inset 0 0 0 3px #fffdf8, inset 0 0 0 4px rgba(139,38,53,0.6)" }}
              role="img"
              aria-label={c.stamped}
            >
              <span className="block font-display text-[1.5rem] font-semibold tracking-[0.22em]">{c.stamped}</span>
            </motion.div>
          ) : (
            <>
              <Button variant="wine" onClick={confirm} className="w-full">
                {c.confirm}
              </Button>
              <p className="mt-3 text-xs text-muted">{c.confirmHint}</p>
            </>
          )}
        </div>
      </motion.article>

      {accepted && (
        <motion.div
          initial={fresh && !reduce ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fresh && !reduce ? 0.7 : 0, duration: 0.8 }}
          className="mt-8 flex w-full flex-col items-center"
        >
          <p className="max-w-xs font-display text-[1.25rem] italic leading-snug text-mocha">{c.done}</p>
          <div className="mt-6 w-full">
            <Countdown date={date} />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={async () => setCopied((await copyText(c.reply)) ? "ok" : "fail")}>
              <Copy className="h-4 w-4" aria-hidden /> {c.copyMsg}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                downloadPassPNG(date);
                setSaved(true);
              }}
            >
              <Download className="h-4 w-4" aria-hidden /> {c.download}
            </Button>
            <Button variant="ghost" onClick={() => downloadICS(date)}>
              <CalendarPlus className="h-4 w-4" aria-hidden /> {c.calendar}
            </Button>
          </div>
          <p className="mt-3 min-h-[1.25rem] max-w-xs text-xs text-muted" role="status">
            {copied === "ok" ? c.copied : copied === "fail" ? `${c.copyFail} “${c.reply}”` : saved ? c.saved : ""}
          </p>
          {storageFailed && <p className="mt-2 text-xs text-wine">{c.storageWarning}</p>}
        </motion.div>
      )}
      {accepted && fresh && <GoldDust count={22} />}
    </Stage>
  );
}
