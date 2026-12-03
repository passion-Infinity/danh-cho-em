"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarPlus, Heart, Pencil, Ticket as TicketIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatLong } from "@/lib/date";
import { downloadICS } from "@/lib/ics";
import { downloadTicketPNG } from "@/lib/ticket";
import type { SavedInvitation } from "@/lib/types";
import Button from "../ui/Button";
import Countdown from "../ui/Countdown";
import HeartBurst from "../ui/HeartBurst";
import Memories from "../ui/Memories";
import Ticket from "./Ticket";

type Props = {
  data: SavedInvitation;
  storageFailed: boolean;
  /** Only passed when the host opens the page with the private key. */
  sendStatus: "idle" | "sending" | "sent" | "failed" | null;
  onRetry: () => void;
  /** Editing is only offered to the host; for her, answers are "final". */
  canEdit: boolean;
  onEdit: () => void;
};

export default function Confirmation({ data, storageFailed, sendStatus, canEdit, onRetry, onEdit }: Props) {
  const c = siteConfig.copy.confirmation;
  const reduce = useReducedMotion();
  const [note, setNote] = useState("");

  const flash = (text: string) => {
    setNote(text);
    window.setTimeout(() => setNote(""), 3200);
  };

  const saveTicket = async () => {
    try {
      await downloadTicketPNG(data);
      flash(c.saved);
    } catch {
      flash("That didn't work here. A screenshot of the ticket does the job too.");
    }
  };

  const saveCalendar = () => {
    try {
      downloadICS(data, formatLong(data.date));
      flash(c.saved);
    } catch {
      flash("Couldn't create the calendar file on this device.");
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col items-center px-5 pb-14 pt-12 text-center sm:px-8"
      aria-labelledby="confirm-title"
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <motion.span
          animate={reduce ? undefined : { scale: [1, 1.14, 1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
          className="text-caramel"
        >
          <Heart className="h-14 w-14" fill="currentColor" strokeWidth={0} aria-hidden />
        </motion.span>
        <HeartBurst count={12} />
      </div>

      <h1 id="confirm-title" className="mt-3 font-display text-[2.2rem] font-medium leading-tight sm:text-5xl">
        {c.headline}
      </h1>

      <div className="mt-8 w-full">
        <Ticket data={data} />
      </div>

      {data.message && (
        <p className="mt-6 max-w-md whitespace-pre-line break-words font-display text-xl italic leading-snug text-caramel">
          “{data.message}”
        </p>
      )}

      <Countdown date={data.date} />

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Button onClick={saveTicket}>
          <TicketIcon className="h-4 w-4" aria-hidden /> {c.saveTicket}
        </Button>
        <Button variant="ghost" onClick={saveCalendar}>
          <CalendarPlus className="h-4 w-4" aria-hidden /> {c.saveCalendar}
        </Button>
      </div>
      <p className="mt-3 h-5 text-sm text-caramel" role="status" aria-live="polite">
        {note}
      </p>

      <Memories />

      <p className="mt-10 max-w-md font-display text-2xl italic leading-snug text-mocha">{c.closing}</p>

      {storageFailed && <p className="mt-4 max-w-sm text-sm text-muted">{c.storageWarning}</p>}

      {sendStatus && (
        <p className="mt-6 rounded-full bg-champagne px-4 py-1.5 text-xs text-mocha" role="status">
          Host view · email: {sendStatus}
          {sendStatus === "failed" && (
            <button type="button" onClick={onRetry} className="ml-2 font-medium underline underline-offset-2">
              retry
            </button>
          )}
        </p>
      )}

      {canEdit ? (
        <button
          type="button"
          onClick={onEdit}
          className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm text-muted underline-offset-4 hover:text-mocha hover:underline"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden /> {c.change} (host only)
        </button>
      ) : (
        <p className="mt-8 text-sm text-muted">{c.noTakeBacks}</p>
      )}
    </motion.section>
  );
}
