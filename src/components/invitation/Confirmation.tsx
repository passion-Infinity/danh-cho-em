"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarHeart, Check, ClipboardCopy, Heart, Pencil } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatLong } from "@/lib/date";
import { downloadICS, summaryText } from "@/lib/ics";
import type { SavedInvitation } from "@/lib/types";
import Button from "../ui/Button";
import Countdown from "../ui/Countdown";
import HeartBurst from "../ui/HeartBurst";
import Memories from "../ui/Memories";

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
  const dateLabel = formatLong(data.date);

  const foods = data.foods
    .map((id) => siteConfig.foods.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const atmosphere = siteConfig.atmospheres.find((a) => a.id === data.atmosphere);

  const flash = (text: string) => {
    setNote(text);
    window.setTimeout(() => setNote(""), 3200);
  };

  const save = () => {
    try {
      downloadICS(data, dateLabel);
      flash(c.saved);
    } catch {
      flash("Hmm, that didn't work. Try copying the details instead.");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText(data, dateLabel));
      flash(c.copied);
    } catch {
      flash("Copying isn't available here. A screenshot works too!");
    }
  };

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Our date", value: dateLabel },
    {
      label: "Craving",
      value: (
        <span className="flex flex-wrap gap-1.5">
          {foods.map((f) => (
            <span key={f.id} className="rounded-full bg-champagne px-3 py-1 text-sm">
              {f.emoji} {f.label}
            </span>
          ))}
        </span>
      ),
    },
    { label: "The mood", value: atmosphere?.label ?? "" },
  ];
  if (data.time) rows.push({ label: "Around", value: data.time });
  if (data.place) rows.push({ label: "A place you love", value: data.place });
  if (data.requests) rows.push({ label: "Special requests", value: data.requests });

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col items-center px-5 pb-14 pt-14 text-center sm:px-8"
      aria-labelledby="confirm-title"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        <motion.span
          animate={reduce ? undefined : { scale: [1, 1.14, 1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
          className="text-caramel"
        >
          <Heart className="h-16 w-16" fill="currentColor" strokeWidth={0} aria-hidden />
        </motion.span>
        <HeartBurst count={12} />
      </div>

      <h1 id="confirm-title" className="mt-4 font-display text-[2.2rem] font-medium leading-tight sm:text-5xl">
        {c.headline}
      </h1>

      <motion.dl
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } } }}
        className="card-surface mt-8 w-full divide-y divide-milk/50 overflow-hidden text-left"
      >
        {rows.map((r) => (
          <motion.div
            key={r.label}
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
            className="px-5 py-3.5"
          >
            <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-caramel">{r.label}</dt>
            <dd className="mt-1 break-words text-[15px] leading-relaxed">{r.value}</dd>
          </motion.div>
        ))}
        {data.message && (
          <motion.div
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
            className="bg-champagne/50 px-5 py-4"
          >
            <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-caramel">Your message</dt>
            <dd className="mt-1 whitespace-pre-line break-words font-display text-xl italic leading-snug">
              “{data.message}”
            </dd>
          </motion.div>
        )}
      </motion.dl>

      {sendStatus && (
        <p className="mt-4 rounded-full bg-champagne px-4 py-1.5 text-xs text-mocha" role="status">
          Host view · email: {sendStatus}
          {sendStatus === "failed" && (
            <button type="button" onClick={onRetry} className="ml-2 font-medium underline underline-offset-2">
              retry
            </button>
          )}
        </p>
      )}

      <Countdown date={data.date} />

      <div className="card-surface mt-9 w-full px-6 py-6 text-left">
        <p className="font-display text-xl italic text-caramel">{c.todoTitle}</p>
        <ul className="mt-3 space-y-2.5">
          {c.todo.map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.35 }}
              className="flex items-start gap-3 text-[15px] leading-snug"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-caramel text-cream">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              {t}
            </motion.li>
          ))}
        </ul>
      </div>

      <Memories />

      <p className="mt-10 max-w-md font-display text-2xl italic leading-snug text-mocha">{c.closing}</p>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Button onClick={save}>
          <CalendarHeart className="h-4 w-4" aria-hidden /> {c.save}
        </Button>
        <Button variant="ghost" onClick={copy}>
          <ClipboardCopy className="h-4 w-4" aria-hidden /> {c.copy}
        </Button>
      </div>
      <p className="mt-3 h-5 text-sm text-caramel" role="status" aria-live="polite">
        {note}
      </p>

      {storageFailed && <p className="mt-2 max-w-sm text-sm text-muted">{c.storageWarning}</p>}

      {canEdit ? (
        <button
          type="button"
          onClick={onEdit}
          className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm text-muted underline-offset-4 hover:text-mocha hover:underline"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden /> {c.change} (host only)
        </button>
      ) : (
        <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted">{c.noTakeBacks}</p>
      )}
    </motion.section>
  );
}
