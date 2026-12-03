"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "../ui/Button";
import EmojiBurst from "../ui/EmojiBurst";
import StepFrame from "../ui/StepFrame";
import SignaturePad, { type SignatureHandle } from "./SignaturePad";

type Props = {
  rating: number;
  onRating: (n: number) => void;
  onSend: (signature: string) => void;
  onBack: () => void;
  stepInfo: { step: number; total: number };
};

export default function OfficialStep({ rating, onRating, onSend, onBack, stepInfo }: Props) {
  const c = siteConfig.copy.official;
  const reduce = useReducedMotion();
  const pad = useRef<SignatureHandle>(null);
  const [ink, setInk] = useState(false);
  const [burst, setBurst] = useState(0);
  const [nudge, setNudge] = useState(false);

  const send = () => {
    const sig = pad.current?.toDataURL();
    if (!sig) {
      setNudge(true);
      return;
    }
    onSend(sig);
  };

  return (
    <StepFrame step={stepInfo.step} total={stepInfo.total} title={c.headline} subtitle={c.sub} onBack={onBack}>
      <div className="mx-auto flex max-w-md flex-col gap-8">
        <div className="text-center">
          <p className="text-sm font-medium text-mocha">{c.ratingLabel}</p>
          <div className="relative mt-3 flex justify-center gap-1" role="radiogroup" aria-label={c.ratingLabel}>
            {[1, 2, 3, 4, 5].map((n) => (
              <motion.button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                onClick={() => {
                  onRating(n);
                  setBurst((b) => b + 1);
                }}
                whileHover={{ scale: 1.15, rotate: -6 }}
                whileTap={{ scale: 0.88 }}
                className="flex h-12 w-12 items-center justify-center"
              >
                <Star
                  className={`h-9 w-9 transition-colors ${n <= rating ? "text-caramel" : "text-milk"}`}
                  fill={n <= rating ? "currentColor" : "none"}
                  strokeWidth={1.4}
                  aria-hidden
                />
              </motion.button>
            ))}
            <EmojiBurst emoji="⭐" burstKey={burst} count={6} />
          </div>
          <div className="mt-3 min-h-[4rem]" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              {rating > 0 && (
                <motion.p
                  key={rating}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  className="font-display text-xl italic leading-snug text-caramel"
                >
                  {c.ratingReplies[rating - 1]}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div>
          <SignaturePad
            ref={pad}
            label={c.signLabel}
            hint={c.signHint}
            onChange={(v) => {
              setInk(v);
              if (v) setNudge(false);
            }}
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-caramel" aria-live="polite">
              {nudge ? c.needSignature : ""}
            </span>
            <button
              type="button"
              onClick={() => pad.current?.clear()}
              disabled={!ink}
              className="min-h-[44px] px-2 text-sm text-muted underline underline-offset-4 hover:text-mocha disabled:no-underline disabled:opacity-40"
            >
              {c.clear}
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <Button onClick={send}>{c.send} →</Button>
        </div>
      </div>
    </StepFrame>
  );
}
