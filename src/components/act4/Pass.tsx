"use client";

import { useEffect, useState } from "react";
import { Download, Pencil } from "lucide-react";
import { copy } from "@/config/copy";
import type { Plan } from "@/plan/state";
import { saveTicketImage } from "@/plan/ticket";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import ChibiCouple from "@/components/ui/Chibi";
import Stage from "@/components/ui/Stage";
import PlanTicket from "@/components/chapters/PlanTicket";

/** Màn cuối sau khi em đồng ý: một tấm vé, hai nút (lưu vé, sửa lại) và một lời chốt. */
export default function Pass({
  plan, storageFailed, hostNote, onEdit,
}: { plan: Plan; storageFailed?: boolean; hostNote?: string; onEdit: () => void }) {
  const [img, setImg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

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
      <ChibiCouple className="w-28" />
      <h1 className="mt-3 font-display text-[2rem] font-medium italic leading-tight text-mocha">{copy.pass.done}</h1>
      <p className="mb-6 mt-2 max-w-xs text-[15px] text-gold-300">{copy.pass.doneSub}</p>

      <PlanTicket plan={plan} countdown />

      <div className="mt-7 flex w-full max-w-xs flex-col items-center gap-1">
        <Button className="w-full" onClick={save} disabled={busy}>
          <Download className="h-4 w-4" aria-hidden /> {busy ? "Đang vẽ vé…" : copy.pass.download}
        </Button>
        <Button variant="ghost" className="border-transparent text-muted" onClick={onEdit}>
          <Pencil className="h-4 w-4" aria-hidden /> {copy.pass.edit}
        </Button>
      </div>
      <p className="mt-4 max-w-xs font-display text-lg italic text-gold-300">{copy.pass.closing}</p>

      {img && (
        <div className="mx-auto mt-5 max-w-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="Vé hẹn của mình" className="w-full rounded-xl shadow-lift" />
          <p className="mt-2 text-xs text-muted">Nếu máy chưa tự lưu, em giữ lên ảnh rồi chọn “Lưu ảnh” nhé.</p>
        </div>
      )}
      {storageFailed && <p className="mt-3 text-xs text-gold-300">{copy.pass.storageWarning}</p>}
      {hostNote && <p className="mt-4 rounded-full border border-milk/40 px-3 py-1 text-xs text-muted">{hostNote}</p>}
    </Stage>
  );
}
