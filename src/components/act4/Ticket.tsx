"use client";

import { copy } from "@/config/copy";
import type { ISODate } from "@/lib/date";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";
import { useState } from "react";
import TicketCard from "./TicketCard";

/** Chặng 4: the date ticket and the "Chốt kèo" button. */
export default function Ticket({ date, onSeal }: { date: ISODate; onSeal: () => void }) {
  const [sealing, setSealing] = useState(false);
  const [burst, setBurst] = useState(0);
  const c = copy.ticket;
  const seal = () => {
    if (sealing) return;
    setSealing(true);
    setBurst(1);
    window.setTimeout(onSeal, 1500);
  };
  return (
    <Stage label="Vé hẹn hò sinh nhật">
      <Celebration trigger={burst} />
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mb-6 mt-2 max-w-xs text-[15px] text-muted">{c.sub}</p>
      <TicketCard date={date} />
      <Button className="mt-8 w-full max-w-xs" onClick={seal} disabled={sealing}>
        {c.seal}
      </Button>
    </Stage>
  );
}
