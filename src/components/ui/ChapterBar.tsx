"use client";

import { ChevronLeft } from "lucide-react";
import { CHAPTERS, type Stage } from "@/lib/journey";

/** Thanh tiến trình sáu chương + nút quay lại, nằm sát mép trên (nút nhạc nằm bên phải). */
export default function ChapterBar({ stage, onBack }: { stage: Stage; onBack?: () => void }) {
  const cur = Math.max(0, CHAPTERS.findIndex((c) => c.stage === (stage === "pass" ? "date" : stage)));
  return (
    <div className="fixed inset-x-0 top-0 z-30 border-b border-milk/20 bg-night-900/80 py-3 pl-3 pr-[6.5rem] backdrop-blur-md sm:pr-[16rem]">
      <div className="mx-auto flex max-w-3xl items-center gap-1">
      <button
        type="button"
        aria-label="Quay lại"
        onClick={onBack}
        disabled={!onBack}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-milk/40 bg-paper/70 text-gold-300 backdrop-blur transition active:scale-95 disabled:opacity-30"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden />
      </button>
      <div
        className="min-w-0 flex-1 pl-2"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={CHAPTERS.length}
        aria-valuenow={cur + 1}
        aria-label={`Chương ${cur + 1}/${CHAPTERS.length}: ${CHAPTERS[cur].name}`}
      >
        <div className="flex gap-1">
          {CHAPTERS.map((c, i) => (
            <span key={c.stage} className="h-[3px] flex-1 overflow-hidden rounded-full bg-milk/30">
              <span className="block h-full bg-gold-400 transition-[width] duration-500" style={{ width: i <= cur ? "100%" : "0%" }} />
            </span>
          ))}
        </div>
        <p className="mt-1.5 truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-caramel">
          {cur + 1}/{CHAPTERS.length} · {CHAPTERS[cur].name}
        </p>
      </div>
      </div>
    </div>
  );
}
