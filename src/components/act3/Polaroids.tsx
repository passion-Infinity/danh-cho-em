"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig, type Keepsake } from "@/config/site";
import { copy } from "@/config/copy";
import ChibiScene from "@/components/ui/ChibiScene";
import Button from "@/components/ui/Button";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

function Face({ k }: { k: Keepsake }) {
  return (
    <div className="flex h-full flex-col rounded-md bg-[#f7efe0] p-3 pb-4 text-night-900 shadow-lift">
      <div className="relative flex-1 overflow-hidden rounded-sm bg-gradient-to-br from-[#e9c27f] via-[#d98e7a] to-[#6a4c8c]">
        {k.scene && !k.src ? (
          <ChibiScene scene={k.scene} />
        ) : k.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${k.src}`} alt={k.caption} className="h-full w-full object-cover object-[50%_30%]" draggable={false} />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-6xl" aria-hidden>{k.emoji}</span>
        )}
      </div>
      <p className="mt-3 text-center font-display text-lg italic leading-tight">{k.caption}</p>
    </div>
  );
}

export default function Polaroids({ seen, onSeen, onDone }: { seen: string[]; onSeen: (id: string) => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState(siteConfig.keepsakes.map((k) => k.id));
  const [flipped, setFlipped] = useState<string | null>(null);
  const byId = (id: string) => siteConfig.keepsakes.find((k) => k.id === id)!;
  const total = siteConfig.keepsakes.length;
  const count = new Set(seen).size;

  const [dx, setDx] = useState(0);
  const g = useRef<{ x: number; moved: boolean } | null>(null);
  const moved = useRef(false);

  const next = () => {
    setDx(0);
    setFlipped(null);
    setOrder((o) => [...o.slice(1), o[0]]);
  };

  return (
    <Stage label="Kỷ niệm">
      <Eyebrow>{copy.memories.eyebrow}</Eyebrow>
      <Title>{copy.memories.title}</Title>
      <p className="mt-3 text-[15px] text-muted">{copy.memories.sub}</p>

      <div className="relative mt-8 h-[22rem] w-[15.5rem]" style={{ perspective: 1000 }}>
        {order.map((id, i) => {
          const k = byId(id);
          const top = i === 0;
          if (i > 2) return null;
          const isFlipped = flipped === id;
          return (
            <motion.div
              key={id}
              className={`absolute inset-0 ${top ? "cursor-grab" : "pointer-events-none"}`}
              style={{ zIndex: 10 - i, touchAction: "pan-y" }}
              initial={false}
              animate={{ scale: 1 - i * 0.05, y: i * 12, rotate: top ? dx / 18 : i % 2 ? 4 : -4, x: top ? dx : 0, opacity: 1 }}
              transition={g.current ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
              onPointerDown={top ? (e) => {
                g.current = { x: e.clientX, moved: false };
                moved.current = false;
              } : undefined}
              onPointerMove={top ? (e) => {
                const s0 = g.current;
                if (!s0) return;
                const d = e.clientX - s0.x;
                if (Math.abs(d) > 8 && !moved.current) {
                  moved.current = true;
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                }
                setDx(d);
              } : undefined}
              onPointerUp={top ? () => {
                const d = dx;
                g.current = null;
                if (Math.abs(d) > 90) next();
                else setDx(0);
              } : undefined}
              onPointerCancel={top ? () => { g.current = null; setDx(0); } : undefined}
            >
              <motion.button
                type="button"
                disabled={!top}
                onClick={() => {
                  if (!top || moved.current) return;
                  setFlipped(isFlipped ? null : id);
                  onSeen(id);
                }}
                aria-label={`${k.caption}. ${isFlipped ? "Chạm để lật lại" : "Chạm để đọc mặt sau"}`}
                className="relative block h-full w-full"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: reduce ? 0.01 : 0.55 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                  <Face k={k} />
                </div>
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-md bg-[#f7efe0] p-6 text-night-900 shadow-lift"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <p className="font-display text-xl italic leading-snug">{k.back}</p>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-6 text-xs text-muted" aria-live="polite">
        {copy.memories.hint} · {copy.memories.seen(count, total)}
      </p>
      {count >= total && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Button className="mt-5" onClick={onDone}>{copy.memories.next}</Button>
        </motion.div>
      )}
      {count < total && (
        <button type="button" onClick={next} className="mt-3 text-xs text-muted underline underline-offset-4">
          Tấm kế tiếp
        </button>
      )}
    </Stage>
  );
}
