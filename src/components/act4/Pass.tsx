"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Pencil } from "lucide-react";
import { copy } from "@/config/copy";
import type { Plan } from "@/plan/state";
import { saveTicketImage } from "@/plan/ticket";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Bouquet from "@/components/ui/Bouquet";
import Stage from "@/components/ui/Stage";
import PlanTicket from "@/components/chapters/PlanTicket";

/** Màn cuối sau khi em đồng ý: một tấm vé, hai nút (lưu vé, sửa lại) và một lời chốt. */
export default function Pass({
  plan, storageFailed, hostNote, onEdit,
}: { plan: Plan; storageFailed?: boolean; hostNote?: string; onEdit: () => void }) {
  const reduce = useReducedMotion();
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
      <Bouquet className="h-24 w-24 [@media(max-height:900px)]:h-16 [@media(max-height:900px)]:w-16" />
      <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 1.6, duration: 0.8 }}>
        <h1 className="mt-1 font-display text-[1.7rem] font-medium italic leading-tight text-mocha">{copy.pass.done}</h1>
        <p className="mb-3 mt-1 max-w-xs text-[14px] text-gold-300">{copy.pass.doneSub}</p>
      </motion.div>

      <PlanTicket plan={plan} countdown stamp />

      <div className="mt-4 flex w-full max-w-xs flex-col items-center gap-1">
        <Button className="w-full" onClick={save} disabled={busy}>
          <Download className="h-4 w-4" aria-hidden /> {busy ? "Đang vẽ vé…" : copy.pass.download}
        </Button>
        <Button variant="ghost" className="border-transparent text-muted" onClick={onEdit}>
          <Pencil className="h-4 w-4" aria-hidden /> {copy.pass.edit}
        </Button>
      </div>
      <p className="mt-2 max-w-xs font-display text-base italic text-gold-300">{copy.pass.closing}</p>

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
