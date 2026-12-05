"use client";

import { ArrowRight } from "lucide-react";
import { copy } from "@/config/copy";
import type { Plan } from "@/plan/state";
import { summary } from "@/plan/ticket";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";
import PlanTicket, { type EditTarget } from "./PlanTicket";

/** Chương 6, phần 1: tóm tắt buổi hẹn từ mọi lựa chọn, sửa từng mục được ngay. */
export default function DatePlan({ plan, onEdit, onNext, onReview }: { plan: Plan; onEdit: (t: EditTarget) => void; onNext: () => void; onReview: () => void }) {
  const c = copy.date;
  const empty = summary(plan).every((r) => r.value.length === 0);
  return (
    <Stage label="Buổi hẹn của mình" top>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mb-6 mt-2 max-w-xs text-[15px] text-muted">{c.sub}</p>
      <PlanTicket plan={plan} onEdit={onEdit} />
      {empty && <p className="mt-4 max-w-xs text-[13px] text-muted">{c.empty}</p>}
      <Button className="mt-8" onClick={onNext}>
        {c.next} <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
      <Button variant="ghost" className="mt-2 border-transparent" onClick={onReview}>
        {c.review}
      </Button>
    </Stage>
  );
}
