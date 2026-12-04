"use client";

import { useState } from "react";
import { CalendarPlus, Copy, Download } from "lucide-react";
import { copy } from "@/config/copy";
import type { ISODate } from "@/lib/date";
import { downloadPassPNG } from "@/lib/pass";
import { downloadICS } from "@/lib/ics";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage from "@/components/ui/Stage";
import ChibiCouple from "@/components/ui/Chibi";
import TicketCard from "./TicketCard";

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
  return (
    <Stage label="Đã chốt kèo">
      <Celebration trigger={1} />
      <h1 className="font-display text-[1.9rem] font-medium italic leading-tight text-mocha">{copy.pass.done}</h1>
      <p className="mb-6 mt-2 text-[15px] text-gold-300">{copy.pass.doneSub}</p>
      <TicketCard date={date} />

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
