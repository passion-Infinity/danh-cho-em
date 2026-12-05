"use client";

import { ArrowRight } from "lucide-react";
import { copy } from "@/config/copy";
import type { Plan } from "@/plan/state";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";
import PlanTicket, { type EditTarget } from "./PlanTicket";

/** Chương 6, phần 1: tóm tắt buổi hẹn từ mọi lựa chọn, sửa từng mục được ngay. */
export default function DatePlan({ plan, onEdit, onNext, onReview }: { plan: Plan; onEdit: (t: EditTarget) => void; onNext: () => void; onReview: () => void }) {
  const c = copy.date;
  return (
    <Stage label="Buổi hẹn của mình" top>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mb-3 mt-1.5 max-w-xs text-[14px] text-muted [@media(max-height:940px)]:hidden">{c.sub}</p>
      <PlanTicket plan={plan} onEdit={onEdit} />
      <Button className="mt-4" onClick={onNext}>
        {c.next} <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
      <Button variant="ghost" className="mt-0 border-transparent" onClick={onReview}>
        {c.review}
      </Button>
    </Stage>
  );
}
