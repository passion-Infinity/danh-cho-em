"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "../ui/Button";

type Phase = "closed" | "flap" | "card" | "done";

/**
 * Opening screen: headline, an envelope with a wax-style seal, and a button.
 * The flap rotates open, the card slides out, then we hand over to the next step.
 */
export default function Envelope({ onOpened }: { onOpened: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("closed");
  const timers = useRef<number[]>([]);
  const c = siteConfig.copy.hero;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== "closed") return;
    const t = reduce ? 0.25 : 1;
    setPhase("flap");
    timers.current.push(
      window.setTimeout(() => setPhase("card"), 750 * t),
      window.setTimeout(() => setPhase("done"), 1750 * t),
      window.setTimeout(onOpened, 2500 * t),
    );
  };

  const opened = phase !== "closed";

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 mx-auto flex min-h-[100dvh] max-w-xl flex-col items-center justify-center px-6 py-10 text-center"
    >
      <motion.div
        animate={{ opacity: phase === "done" ? 0 : 1, y: phase === "done" ? -12 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-caramel">
          {c.envelopeCaption}
        </p>
        <h1 className="font-display text-[2.25rem] font-medium leading-[1.12] sm:text-[3.25rem]">
          {c.headline}
        </h1>
        <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-muted sm:text-base">
          {c.sub}
        </p>
      </motion.div>

      {/* The envelope */}
      <div className="mt-10 w-full max-w-[380px] [perspective:1100px]">
        <motion.button
          type="button"
          onClick={open}
          disabled={opened}
          aria-label={c.button}
          whileHover={opened ? undefined : { y: -4, rotate: -0.6 }}
          animate={reduce ? undefined : opened ? { y: 0 } : { y: [0, -6, 0] }}
          transition={opened ? { duration: 0.3 } : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative block aspect-[3/2] w-full cursor-pointer rounded-lg disabled:cursor-default"
        >
          {/* back of envelope */}
          <div className="absolute inset-0 rounded-lg bg-[#c9b296] shadow-lift" />

          {/* the card inside */}
          <motion.div
            className="absolute inset-x-[7%] bottom-[6%] top-[8%] flex flex-col items-center justify-center rounded-md border border-milk/70 bg-paper text-mocha shadow-soft"
            style={{ zIndex: phase === "card" || phase === "done" ? 20 : 10 }}
            animate={{
              y: phase === "card" || phase === "done" ? "-62%" : "0%",
              scale: phase === "done" ? 1.06 : 1,
            }}
            transition={{ duration: reduce ? 0.2 : 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-display text-2xl italic text-caramel sm:text-3xl">{c.cardLine}</span>
            <span className="mt-2 h-px w-10 bg-milk" />
            <Heart className="mt-3 h-4 w-4 text-caramel" fill="currentColor" strokeWidth={0} aria-hidden />
          </motion.div>

          {/* front pocket (everything but the top V) */}
          <div
            className="absolute inset-0 z-20 rounded-lg bg-milk"
            style={{ clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)" }}
          />
          <div
            className="absolute inset-0 z-20 rounded-lg bg-[#cdb89e]"
            style={{ clipPath: "polygon(0 100%, 50% 52%, 100% 100%)" }}
          />

          {/* flap */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[58%] origin-top bg-[#c2aa8d]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              zIndex: phase === "closed" || phase === "flap" ? 30 : 5,
              transformStyle: "preserve-3d",
            }}
            animate={{ rotateX: opened ? 180 : 0 }}
            transition={{ duration: reduce ? 0.2 : 0.75, ease: [0.4, 0, 0.2, 1] }}
          />

          {/* seal */}
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-[53%] z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-caramel text-cream shadow-soft ring-4 ring-caramel/25"
            animate={{ opacity: opened ? 0 : 1, scale: opened ? 0.4 : 1 }}
            transition={{ duration: 0.35 }}
          >
            <Heart className="h-5 w-5" fill="currentColor" strokeWidth={0} />
          </motion.span>
        </motion.button>
      </div>

      <motion.div
        className="mt-12"
        animate={{ opacity: phase === "closed" ? 1 : 0, y: phase === "closed" ? 0 : 8 }}
        transition={{ duration: 0.4 }}
      >
        <Button onClick={open} disabled={opened} tabIndex={opened ? -1 : 0}>
          {c.button}
        </Button>
      </motion.div>
    </motion.section>
  );
}
