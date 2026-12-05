"use client";

import { Heart } from "lucide-react";
import ChibiCouple from "./Chibi";
import Photo from "./Photo";

/** Thẻ polaroid lật được: mặt trước là ảnh (hoặc hình vẽ), mặt sau là lời anh viết. */
export default function Polaroid({
  photoName, position, kicker, caption, back, flipped, onFlip, hint,
}: { photoName: string; position: string; kicker: string; caption: string; back: string; flipped: boolean; onFlip: () => void; hint: string }) {
  return (
    <div className="flip-scene mx-auto w-[clamp(15rem,calc((100dvh-25rem)*0.714),19rem)]">
      <button
        type="button"
        onClick={onFlip}
        aria-label={flipped ? `${kicker}: lật lại` : `${kicker}: ${hint}`}
        className="relative block aspect-[3/4.2] w-full text-left"
      >
        <div className="flip-inner absolute inset-0" data-flipped={flipped}>
          <div className="flip-face paper-card absolute inset-0 flex flex-col rounded-md p-3 pb-3.5">
            {photoName ? (
              <Photo name={photoName} position={position} className="min-h-0 flex-1 rounded-sm" />
            ) : (
              <div className="grid min-h-0 flex-1 place-items-center rounded-sm bg-gradient-to-br from-[#f3dccb] to-[#ead0b8]">
                <ChibiCouple className="w-4/5" />
              </div>
            )}
            <div className="px-1 pt-3 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8a6a3a]">{kicker}</p>
              <p className="mt-0.5 font-script text-[1.35rem] leading-tight text-[#7a2a4a]">{caption}</p>
            </div>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-md"
              style={{ backgroundImage: "linear-gradient(115deg, transparent 38%, rgba(255,255,255,0.45) 50%, transparent 62%)", backgroundSize: "250% 100%", animation: "sheen 6s ease-in-out infinite" }}
            />
            {!flipped && <span className="pointer-events-none absolute right-5 top-5 rounded-full bg-night-900/70 px-2.5 py-1 text-[10px] font-semibold text-gold-300">{hint}</span>}
          </div>
          <div className="flip-face paper-card absolute inset-0 flex flex-col justify-center overflow-hidden rounded-md p-5 text-center" style={{ transform: "rotateY(180deg)" }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8a6a3a]">{kicker}</p>
            <p className={`mt-3 font-display italic leading-relaxed ${back.length > 400 ? "text-[0.84rem]" : back.length > 220 ? "text-[0.95rem]" : "text-[1.1rem]"}`}>{back}</p>
            <Heart className="mx-auto mt-4 h-4 w-4 text-[#7a2a4a]/70" strokeWidth={1.5} aria-hidden />
          </div>
        </div>
      </button>
    </div>
  );
}
