"use client";

import { useEffect, useState } from "react";
import { CalendarPlus, Copy, Download, Eye, Pencil, RotateCcw } from "lucide-react";
import { copy } from "@/config/copy";
import { chosenDate, type Plan } from "@/plan/state";
import { saveTicketImage } from "@/plan/ticket";
import { downloadICS } from "@/lib/ics";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import ChibiCouple from "@/components/ui/Chibi";
import Stage from "@/components/ui/Stage";
import PlanTicket from "@/components/chapters/PlanTicket";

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

/** Sau khi em đồng ý: vé hẹn, và các việc cuối (xem, sửa, xem lại câu chuyện, lưu vé). */
export default function Pass({
  plan, storageFailed, hostNote, onEdit, onReplay,
}: { plan: Plan; storageFailed?: boolean; hostNote?: string; onEdit: () => void; onReplay: () => void }) {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const [img, setImg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState(true);
  const date = chosenDate(plan);

  useEffect(() => () => { if (img) URL.revokeObjectURL(img); }, [img]);

  const save = async () => {
    setBusy(true);
    const url = await saveTicketImage(plan);
    setBusy(false);
    if (url) setImg(url);
  };

  return (
    <Stage label="Đã đồng ý" top>
      <Celebration trigger={1} />
      <h1 className="font-display text-[1.9rem] font-medium italic leading-tight text-mocha">{copy.pass.done}</h1>
      <p className="mb-6 mt-2 text-[15px] text-gold-300">{copy.pass.doneSub}</p>
      {view && <PlanTicket plan={plan} countdown />}

      <ChibiCouple className="mt-5 w-36" />
      <div className="mt-5 grid w-full max-w-sm grid-cols-2 gap-2.5">
        <Button variant="soft" onClick={() => setView(!view)}><Eye className="h-4 w-4" aria-hidden /> {copy.pass.view}</Button>
        <Button variant="soft" onClick={onEdit}><Pencil className="h-4 w-4" aria-hidden /> {copy.pass.edit}</Button>
        <Button variant="soft" onClick={onReplay}><RotateCcw className="h-4 w-4" aria-hidden /> {copy.pass.replay}</Button>
        <Button onClick={save} disabled={busy}><Download className="h-4 w-4" aria-hidden /> {busy ? "Đang vẽ vé…" : copy.pass.download}</Button>
        {date && <Button variant="ghost" onClick={() => downloadICS(date)}><CalendarPlus className="h-4 w-4" aria-hidden /> {copy.pass.calendar}</Button>}
        <Button variant="ghost" onClick={async () => setCopied((await copyText(copy.pass.reply)) ? "ok" : "fail")}><Copy className="h-4 w-4" aria-hidden /> {copy.pass.copyMsg}</Button>
      </div>
      <p className="mt-3 min-h-[1.25rem] text-xs text-muted" role="status">{copied === "ok" ? copy.pass.copied : copied === "fail" ? `${copy.pass.copyFail} “${copy.pass.reply}”` : ""}</p>
      {img && (
        <div className="mx-auto mt-4 max-w-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="Vé hẹn của mình" className="w-full rounded-xl shadow-lift" />
          <p className="mt-2 text-xs text-muted">Nếu máy chưa tự lưu, em giữ lên ảnh rồi chọn “Lưu ảnh” nhé.</p>
        </div>
      )}
      {storageFailed && <p className="mt-2 text-xs text-gold-300">{copy.pass.storageWarning}</p>}
      {hostNote && <p className="mt-4 rounded-full border border-milk/40 px-3 py-1 text-xs text-muted">{hostNote}</p>}
    </Stage>
  );
}
