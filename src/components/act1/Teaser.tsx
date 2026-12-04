"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { todayInTimezone, parseISO } from "@/lib/date";
import { useMusic } from "@/hooks/useMusic";
import Stage from "@/components/ui/Stage";
import IgniteHold from "./IgniteHold";

function dayLine(): string {
  const today = todayInTimezone(siteConfig.timezone);
  const a = parseISO(today);
  const b = parseISO(siteConfig.inviteDate);
  const diff = Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86400000);
  if (diff > 0) return copy.teaser.before(diff);
  if (diff === 0) return copy.teaser.today;
  return copy.teaser.after;
}

export default function Teaser({ onIgnite }: { onIgnite: () => void }) {
  const [line, setLine] = useState("");
  const [light, setLight] = useState(false);
  const [p, setP] = useState(0);
  const { playing, start } = useMusic();
  useEffect(() => setLine(dayLine()), []);

  const done = () => {
    setLight(true);
    if (!playing) start(); // she just touched the screen, so audio is allowed
    window.setTimeout(onIgnite, 1100);
  };

  return (
    <Stage label="Mở đầu">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.2 }}
        className="mb-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-caramel"
      >
        {line}
      </motion.p>
      <h1 className="font-display text-[2rem] font-medium italic leading-snug text-mocha sm:text-4xl">
        {[copy.teaser.line1, copy.teaser.line2].map((t, i) => (
          <motion.span
            key={t}
            className="block"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 1.1, duration: 1 }}
          >
            {t}
          </motion.span>
        ))}
      </h1>
      <motion.div className="mt-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.9 }}>
        <IgniteHold onDone={done} onProgress={setP} />
        {!playing && <p className="mt-6 text-xs text-muted">{copy.teaser.musicHint}</p>}
      </motion.div>
      <AnimatePresence>
        {(light || p > 0.02) && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: light ? 1 : p * 0.35 }}
            transition={{ duration: light ? 0.9 : 0.1 }}
            style={{ background: "radial-gradient(circle at 50% 55%, #fff4d2 0%, #f6dda5 35%, rgba(233,194,127,0.5) 70%, rgba(233,194,127,0) 100%)" }}
          />
        )}
      </AnimatePresence>
    </Stage>
  );
}
