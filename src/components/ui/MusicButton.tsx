"use client";

import { useMusic } from "@/hooks/useMusic";
import { copy } from "@/config/copy";
import { SkipForward } from "lucide-react";

/** Round "vinyl" button with animated equaliser bars while music plays. */
export default function MusicButton() {
  const { playing, title, toggle, music } = useMusic();
  return (
    <div className="fixed right-4 top-4 z-40 flex items-center gap-2">
      {playing && (
        <>
          <span className="hidden max-w-[9rem] truncate rounded-full bg-paper/80 px-3 py-1 text-[11px] text-muted backdrop-blur sm:block">{title}</span>
          <button
            type="button"
            onClick={() => music.next()}
            aria-label="Bài tiếp theo"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-milk bg-paper/80 text-gold-600 backdrop-blur active:scale-95"
          >
            <SkipForward className="h-4 w-4" aria-hidden />
          </button>
        </>
      )}
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? copy.music.on : copy.music.off}
      className="relative flex h-12 w-12 items-center justify-center rounded-full border border-milk bg-paper/80 shadow-soft backdrop-blur-md transition active:scale-95"
    >
      <span
        aria-hidden
        className={`absolute inset-1 rounded-full border border-gold-500/40 ${playing ? "animate-spinSlow" : ""}`}
        style={{ background: "repeating-radial-gradient(circle, #efe3cf 0 2px, #e4d4ba 2px 4px)" }}
      />
      <span aria-hidden className="relative flex h-4 items-end gap-[3px]">
        {[0, 0.25, 0.5].map((d) => (
          <span
            key={d}
            className={`w-[3px] origin-bottom rounded-full bg-gold-500 ${playing ? "animate-eq" : ""}`}
            style={{ height: "100%", animationDelay: `${d}s`, transform: playing ? undefined : "scaleY(0.35)" }}
          />
        ))}
      </span>
    </button>
    </div>
  );
}
