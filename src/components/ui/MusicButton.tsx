"use client";

import { useMusic } from "@/hooks/useMusic";
import { copy } from "@/config/copy";

/** Round "vinyl" button with animated equaliser bars while music plays. */
export default function MusicButton() {
  const { playing, toggle } = useMusic();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? copy.teaser.music.on : copy.teaser.music.off}
      className="fixed right-4 top-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-milk/50 bg-paper/70 shadow-soft backdrop-blur-md transition active:scale-95"
    >
      <span
        aria-hidden
        className={`absolute inset-1 rounded-full border border-gold-500/30 ${playing ? "animate-spinSlow" : ""}`}
        style={{ background: "repeating-radial-gradient(circle, #141018 0 2px, #1d1727 2px 4px)" }}
      />
      <span aria-hidden className="relative flex h-4 items-end gap-[3px]">
        {[0, 0.25, 0.5].map((d) => (
          <span
            key={d}
            className={`w-[3px] origin-bottom rounded-full bg-gold-400 ${playing ? "animate-eq" : ""}`}
            style={{ height: "100%", animationDelay: `${d}s`, transform: playing ? undefined : "scaleY(0.35)" }}
          />
        ))}
      </span>
    </button>
  );
}
