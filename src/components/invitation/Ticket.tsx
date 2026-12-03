"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { barcodeBars, ticketFields } from "@/lib/ticket";
import type { SavedInvitation } from "@/lib/types";

/** A boarding-pass style summary of her answers. */
export default function Ticket({ data }: { data: SavedInvitation }) {
  const t = siteConfig.ticket;
  const f = ticketFields(data);
  const reduce = useReducedMotion();

  const Field = ({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) => (
    <div className={wide ? "col-span-2" : ""}>
      <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-caramel">{label}</dt>
      <dd className="mt-0.5 break-words font-display text-lg font-medium leading-tight">{value}</dd>
    </div>
  );

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.35 }}
      className="relative w-full overflow-hidden rounded-3xl border border-milk/60 bg-paper text-left shadow-lift"
      aria-label="Your ticket"
    >
      <div className="flex items-center justify-between bg-caramel px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-cream">
        <span>{t.classLabel}</span>
        <span className="hidden sm:inline">{t.title}</span>
      </div>

      <div className="grid sm:grid-cols-[1fr_9.5rem]">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 px-5 py-5">
          <Field label="Date" value={f.dateLong} wide />
          <Field label="Time" value={f.time} />
          <Field label="Dinner" value={f.dinner} />
          <Field label="Destination" value={f.destination} wide />
          <Field label="Passenger" value={t.passenger} />
          <Field label="Driver" value={t.driver} />
          <Field label="Seat" value={t.seat} />
          <Field label="Return" value={t.returnLine} />
          {data.signature && (
            <div className="col-span-2">
              <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-caramel">Signature</dt>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.signature} alt="Your signature" className="mt-1 h-14 w-auto max-w-full object-contain" />
            </div>
          )}
        </dl>

        <div className="relative flex flex-row items-center justify-between gap-3 border-t-2 border-dashed border-milk bg-champagne/70 px-5 py-4 sm:flex-col sm:justify-center sm:border-l-2 sm:border-t-0">
          <div className="text-center">
            <p className="font-display text-5xl font-medium leading-none">{f.day}</p>
            <p className="mt-1 text-xs font-medium tracking-[0.3em] text-caramel">{f.month}</p>
          </div>
          <div className="flex h-12 items-end gap-[2px]" aria-hidden>
            {barcodeBars(data.date, 30).map((b, i) => (
              <span key={i} className="h-full bg-mocha" style={{ width: b }} />
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
