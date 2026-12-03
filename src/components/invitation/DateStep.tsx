"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  formatDayNumber,
  formatLong,
  formatMonthName,
  formatWeekday,
  type ISODate,
} from "@/lib/date";
import Button from "../ui/Button";
import HeartBurst from "../ui/HeartBurst";
import StepFrame from "../ui/StepFrame";
import Calendar from "./Calendar";

type Props = {
  today: ISODate;
  date: ISODate;
  choice: "suggested" | "custom" | null;
  onChange: (date: ISODate, choice: "suggested" | "custom") => void;
  onNext: () => void;
  stepInfo: { step: number; total: number };
};

export default function DateStep({ today, date, choice, onChange, onNext, stepInfo }: Props) {
  const c = siteConfig.copy.date;
  const suggested = siteConfig.inviteDate;
  const [picking, setPicking] = useState(choice === "custom");
  const [burst, setBurst] = useState(0);

  const chooseSuggested = () => {
    setPicking(false);
    onChange(suggested, "suggested");
    setBurst((b) => b + 1);
  };
  const choosePicker = () => {
    setPicking(true);
    onChange(choice === "custom" ? date : suggested, "custom");
  };

  const confirmedSuggested = choice === "suggested" && !picking;
  // Today at the earliest; never before the app's "today".
  const min = today;

  return (
    <StepFrame step={stepInfo.step} total={stepInfo.total} title={c.headline} subtitle={c.message}>
      <div className="mx-auto flex max-w-md flex-col items-center">
        {/* calendar-style date card */}
        <div className="relative">
          <motion.div
            layout
            className="card-surface w-56 overflow-hidden text-center"
            animate={{ scale: confirmedSuggested ? 1.03 : 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <div className="bg-caramel py-2 text-xs font-medium uppercase tracking-[0.3em] text-cream">
              {formatMonthName(picking ? date : suggested)}
            </div>
            <div className="px-4 pb-5 pt-3">
              <p className="font-display text-7xl font-medium leading-none">
                {formatDayNumber(picking ? date : suggested)}
              </p>
              <p className="mt-2 font-display text-xl italic text-caramel">
                {formatWeekday(picking ? date : suggested)}
              </p>
              <p className="mt-1 text-sm text-muted">{(picking ? date : suggested).slice(0, 4)}</p>
            </div>
          </motion.div>
          <AnimatePresence>
            {confirmedSuggested && burst > 0 && <HeartBurst key={burst} />}
          </AnimatePresence>
        </div>

        <p className="sr-only" aria-live="polite">
          {date ? `Selected: ${formatLong(date)}` : ""}
        </p>

        <p className="mt-5 max-w-xs text-center font-display text-lg italic leading-snug text-caramel">
          {c.note}
        </p>

        <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            onClick={chooseSuggested}
            variant={confirmedSuggested ? "primary" : "soft"}
            aria-pressed={confirmedSuggested}
          >
            {confirmedSuggested && <Check className="h-4 w-4" aria-hidden />}
            {c.yes}
          </Button>
          <Button onClick={choosePicker} variant={picking ? "primary" : "ghost"} aria-pressed={picking}>
            {c.other}
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {confirmedSuggested && (
            <motion.p
              key="yes"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 font-display text-2xl italic text-caramel"
            >
              {c.yesConfirmed}
            </motion.p>
          )}
          {picking && (
            <motion.div
              key="picker"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 w-full overflow-hidden"
            >
              <p className="mb-1 text-center font-display text-xl italic text-caramel">{c.otherMessage}</p>
              <p className="mb-4 text-center text-sm text-muted">{c.pickerLabel}</p>
              <Calendar
                value={date}
                suggested={suggested}
                min={min}
                max={siteConfig.datePickerMaxDate}
                onChange={(iso) => onChange(iso, iso === suggested ? "suggested" : "custom")}
              />
              <p className="mt-4 text-center font-display text-xl italic text-caramel" aria-live="polite">
                {c.noted.replace("{weekday}", formatWeekday(date))}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {choice !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8"
            >
              <Button onClick={onNext}>{picking ? c.pickerConfirm : c.next} →</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StepFrame>
  );
}
