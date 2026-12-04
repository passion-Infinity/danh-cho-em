"use client";

import type { ReactNode } from "react";
import ChibiCouple from "./Chibi";

export type SceneId = "winter" | "hands" | "candle" | "bouquet" | "heart";

const BG: Record<SceneId, string> = {
  winter: "linear-gradient(180deg,#1f2a4d 0%,#4a5a8f 60%,#c9d6f5 100%)",
  hands: "linear-gradient(180deg,#3a2a5c 0%,#d98aa8 70%,#ffd6b0 100%)",
  candle: "linear-gradient(180deg,#1a1224 0%,#4a2a35 70%,#8a4a3a 100%)",
  bouquet: "linear-gradient(180deg,#ffd9e4 0%,#ffeef2 100%)",
  heart: "linear-gradient(180deg,#2c3a7a 0%,#7a5fb0 60%,#f2a7c0 100%)",
};

const flakes = Array.from({ length: 16 }, (_, i) => ({ l: (i * 37) % 100, d: (i * 0.6) % 5, s: 3 + (i % 3) }));

function Deco({ scene }: { scene: SceneId }): ReactNode {
  if (scene === "winter")
    return (
      <>
        {flakes.map((f, i) => (
          <span key={i} aria-hidden className="absolute top-0 rounded-full bg-white/90" style={{ left: `${f.l}%`, width: f.s, height: f.s, animation: `fall ${5 + (i % 4)}s linear ${f.d}s infinite` }} />
        ))}
        <span className="absolute right-4 top-4 text-3xl" aria-hidden>🌙</span>
      </>
    );
  if (scene === "candle")
    return (
      <>
        <span className="absolute left-5 top-6 animate-glow text-3xl" aria-hidden>🕯️</span>
        <span className="absolute right-5 top-6 animate-glow text-3xl" aria-hidden style={{ animationDelay: "0.8s" }}>🕯️</span>
        <span className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#5a2f2a] to-transparent" aria-hidden />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-2xl" aria-hidden>🍷 🍰 🍷</span>
      </>
    );
  if (scene === "hands")
    return (
      <>
        <span className="absolute left-5 top-5 text-2xl animate-glow" aria-hidden>✨</span>
        <span className="absolute right-6 top-10 text-xl animate-glow" aria-hidden style={{ animationDelay: "1s" }}>✨</span>
        <span className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#3b2a45]/70 to-transparent" aria-hidden />
      </>
    );
  if (scene === "bouquet")
    return (
      <>
        <span className="absolute left-6 top-6 text-2xl" aria-hidden>🌸</span>
        <span className="absolute right-6 top-14 text-2xl" aria-hidden>💗</span>
        <span className="absolute left-10 bottom-8 text-xl" aria-hidden>🌷</span>
      </>
    );
  return (
    <>
      <span className="absolute left-6 top-6 animate-wiggle text-3xl" aria-hidden>💙</span>
      <span className="absolute right-6 top-8 animate-wiggle text-3xl" aria-hidden style={{ animationDelay: "0.6s" }}>💗</span>
      <span className="absolute inset-x-0 top-3 text-center text-xl" aria-hidden>⭐</span>
    </>
  );
}

/** A little cartoon scene (chubby couple on a themed background) used instead of photos. */
export default function ChibiScene({ scene }: { scene: SceneId }) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: BG[scene] }}>
      <Deco scene={scene} />
      <div className="absolute inset-x-2 bottom-3">
        {scene === "bouquet" ? (
          <ChibiCouple only="her" acc="bouquet" her="wink" className="mx-auto w-[78%]" />
        ) : (
          <ChibiCouple acc={scene === "winter" ? "scarf" : "none"} her={scene === "heart" ? "wink" : "happy"} className="w-full" />
        )}
      </div>
    </div>
  );
}
