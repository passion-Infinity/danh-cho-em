"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatWeekday, type ISODate } from "@/lib/date";

/** Deadpan "request processing" screen: a list of the host's chores ticks off, one by one. */
export default function Processing({ date, onDone }: { date: ISODate; onDone: () => void }) {
  const c = siteConfig.copy.processing;
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const step = reduce ? 160 : 720;

  useEffect(() => {
    if (n < c.lines.length) {
      const id = window.setTimeout(() => setN((v) => v + 1), step);
      return () => clearTimeout(id);
    }
    const id = window.setTimeout(onDone, reduce ? 300 : 900);
    return () => clearTimeout(id);
  }, [n, c.lines.length, step, reduce, onDone]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 mx-auto flex min-h-[100dvh] max-w-md flex-col items-center justify-center px-6"
      aria-live="polite"
    >
      <h1 className="font-display text-3xl font-medium sm:text-4xl">{c.title}</h1>
      <ul className="card-surface mt-8 w-full space-y-3 px-6 py-6">
        {c.lines.map((line, i) => {
          const done = i < n;
          const active = i === n;
          return (
            <motion.li
              key={line}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: done || active ? 1 : 0.25 }}
              className="flex items-center gap-3 text-[15px]"
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  done ? "bg-caramel text-cream" : "border border-milk text-muted"
                }`}
              >
                {done ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                ) : active ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                ) : null}
              </span>
              {line.replace("{weekday}", formatWeekday(date))}
            </motion.li>
          );
        })}
      </ul>
    </motion.section>
  );
}
