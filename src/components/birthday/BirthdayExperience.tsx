"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Mic, Wind } from "lucide-react";
import { birthdayConfig as b } from "@/config/birthday";
import { useBlowDetector } from "@/hooks/useBlowDetector";
import Button from "../ui/Button";
import FloatingHearts from "../ui/FloatingHearts";
import Cake from "./Cake";
import Celebration from "../ui/Celebration";

type Stage = "surprise" | "cake" | "card" | "wish" | "final";

const ease = [0.22, 1, 0.36, 1] as const;

const screen = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
  exit: { opacity: 0, y: -14, transition: { duration: 0.5 } },
};

export default function BirthdayExperience() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>("surprise");
  const [lineTwo, setLineTwo] = useState(false);
  const [showEnter, setShowEnter] = useState(false);
  const [blown, setBlown] = useState(false);
  const [show, setShow] = useState(0);

  const go = useCallback((s: Stage) => {
    setStage(s);
    window.scrollTo({ top: 0 });
  }, []);

  // Step 1 timing: line one, then line two, then the button.
  useEffect(() => {
    if (stage !== "surprise") return;
    setLineTwo(false);
    setShowEnter(false);
    const k = reduce ? 0.3 : 1;
    const t1 = window.setTimeout(() => setLineTwo(true), 2800 * k);
    const t2 = window.setTimeout(() => setShowEnter(true), 5200 * k);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [stage, reduce]);

  const blownRef = useRef(false);
  const blow = useCallback(() => {
    if (blownRef.current) return;
    blownRef.current = true;
    setBlown(true);
    setShow((n) => n + 1);
  }, []);

  const mic = useBlowDetector(blow);
  const stopMic = mic.stop;
  useEffect(() => {
    if (blown) stopMic();
  }, [blown, stopMic]);

  const replay = () => {
    blownRef.current = false;
    setBlown(false);
    go("surprise");
  };

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden text-cream">
      {/* warm dusk backdrop */}
      <div
        aria-hidden
        className="fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(70rem 46rem at 50% 38%, rgba(167,123,85,0.38), transparent 62%), linear-gradient(180deg, #5B4638 0%, #3E3029 62%, #33261F 100%)",
        }}
      />
      <FloatingHearts count={stage === "surprise" ? 6 : 12} tone="dark" />
      <Celebration trigger={show} />

      <AnimatePresence mode="wait">
        {/* STEP 1 — the surprise */}
        {stage === "surprise" && (
          <motion.section
            key="surprise"
            {...screen}
            className="relative z-10 mx-auto flex min-h-[100dvh] max-w-2xl flex-col items-center justify-center px-6 text-center"
          >
            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: "radial-gradient(closest-side, rgba(255,214,150,0.28), transparent)" }}
              animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, delay: 0.5 }}
              className="relative font-display text-3xl italic text-champagne sm:text-4xl"
              aria-live="polite"
            >
              {b.surprise.first}
            </motion.p>
            <div className="relative mt-6 min-h-[5.5rem]">
              <AnimatePresence>
                {lineTwo && (
                  <motion.h1
                    initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.6, ease }}
                    className="font-display text-5xl font-medium leading-tight text-cream sm:text-7xl"
                  >
                    {b.surprise.second}
                  </motion.h1>
                )}
              </AnimatePresence>
            </div>
            <motion.div
              className="relative mt-10"
              initial={false}
              animate={{ opacity: showEnter ? 1 : 0, y: showEnter ? 0 : 10 }}
              transition={{ duration: 0.8 }}
              style={{ pointerEvents: showEnter ? "auto" : "none" }}
            >
              <Button variant="light" onClick={() => go("cake")} tabIndex={showEnter ? 0 : -1}>
                {b.surprise.button}
              </Button>
            </motion.div>
          </motion.section>
        )}

        {/* STEP 2 — the cake */}
        {stage === "cake" && (
          <motion.section
            key="cake"
            {...screen}
            className="relative z-10 mx-auto flex min-h-[100dvh] max-w-2xl flex-col items-center justify-center px-6 py-10 text-center"
          >
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.3 }}
              className="mb-6 font-display text-2xl italic text-champagne sm:text-3xl"
            >
              {b.cake.caption}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3, ease, delay: 0.2 }}
            >
              <Cake lit />
            </motion.div>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
            >
              <Button variant="light" onClick={() => go("card")}>
                {b.cake.button}
              </Button>
            </motion.div>
          </motion.section>
        )}

        {/* STEP 3 — the birthday card */}
        {stage === "card" && (
          <motion.section
            key="card"
            {...screen}
            className="relative z-10 mx-auto flex min-h-[100dvh] max-w-xl flex-col items-center justify-center px-5 py-12"
          >
            <motion.article
              initial={{ rotate: -1.5, y: 30 }}
              animate={{ rotate: 0, y: 0 }}
              transition={{ duration: 1, ease }}
              className="w-full rounded-4xl border border-milk/60 bg-paper px-7 py-10 text-center text-mocha shadow-lift sm:px-12 sm:py-14"
              aria-labelledby="card-title"
            >
              <Heart className="mx-auto h-6 w-6 text-caramel" fill="currentColor" strokeWidth={0} aria-hidden />
              <h1 id="card-title" className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">
                {b.card.headline}
              </h1>
              <span className="mx-auto mt-5 block h-px w-14 bg-milk" aria-hidden />
              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-mocha/90 sm:text-base">
                {b.card.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * (reduce ? 0.05 : 0.9), duration: 0.9 }}
                    className={i === b.card.paragraphs.length - 1 ? "font-display text-2xl italic text-caramel" : ""}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
            </motion.article>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 + b.card.paragraphs.length * (reduce ? 0.05 : 0.9), duration: 0.8 }}
            >
              <Button variant="light" onClick={() => go("wish")}>
                {b.card.button}
              </Button>
            </motion.div>
          </motion.section>
        )}

        {/* STEP 4 — make a wish */}
        {stage === "wish" && (
          <motion.section
            key="wish"
            {...screen}
            className="relative z-10 mx-auto flex min-h-[100dvh] max-w-2xl flex-col items-center justify-center px-6 py-10 text-center"
          >
            <h1 className="mb-6 max-w-md font-display text-3xl italic leading-snug text-champagne sm:text-4xl">
              {b.wish.prompt}
            </h1>
            <Cake lit={!blown} />

            <div className="mt-8 flex min-h-[9rem] flex-col items-center" aria-live="polite">
              {!blown ? (
                <>
                  <Button variant="light" onClick={blow}>
                    <Wind className="h-4 w-4" aria-hidden /> {b.wish.button}
                  </Button>
                  {mic.state !== "unavailable" ? (
                    <button
                      type="button"
                      onClick={mic.state === "listening" ? mic.stop : mic.start}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm text-champagne/80 underline-offset-4 hover:text-cream hover:underline"
                    >
                      <Mic className="h-4 w-4" aria-hidden />
                      {mic.state === "listening" ? b.wish.micListening : b.wish.micButton}
                    </button>
                  ) : (
                    <p className="mt-4 max-w-xs text-sm text-champagne/70">{b.wish.micUnavailable}</p>
                  )}
                </>
              ) : (
                <>
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.6 }}
                    className="max-w-md font-display text-2xl leading-snug text-cream sm:text-3xl"
                  >
                    {b.wish.answer}
                  </motion.p>
                  <motion.div
                    className="mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: reduce ? 0.8 : 4.5, duration: 0.8 }}
                  >
                    <Button variant="light" onClick={() => go("final")}>
                      {b.wish.next}
                    </Button>
                  </motion.div>
                </>
              )}
            </div>
          </motion.section>
        )}

        {/* STEP 5 — final surprise */}
        {stage === "final" && (
          <motion.section
            key="final"
            {...screen}
            className="relative z-10 mx-auto flex min-h-[100dvh] max-w-xl flex-col items-center justify-center px-6 py-12 text-center"
          >
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4 }}
              className="font-display text-3xl italic text-champagne sm:text-4xl"
            >
              {b.final.lead}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: reduce ? 0.2 : 2 }}
              className="mt-8 text-lg leading-[1.8] text-cream/95 sm:text-xl"
            >
              {b.final.message}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: reduce ? 0.4 : 4.6 }}
              className="mt-10 font-display text-4xl italic text-champagne sm:text-5xl"
            >
              {b.final.signature}
            </motion.p>
            <motion.button
              type="button"
              onClick={replay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0.6 : 7.5, duration: 1 }}
              className="mt-12 min-h-[44px] rounded-full px-4 text-sm text-champagne/70 underline-offset-4 hover:text-cream hover:underline"
            >
              {b.final.replay}
            </motion.button>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
