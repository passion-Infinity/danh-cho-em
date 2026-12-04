"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check, Citrus, Coffee, CupSoda, Fish, Flame, Flower2, Gem, Gift, GlassWater, Heart, Leaf, Pencil, Pizza,
  Salad, ShoppingBag, Sparkles, Soup, Beef, Wine, Film, Camera, Waves, Plane, MapPin, Footprints,
} from "lucide-react";
import type { IconKey, Opt } from "./config";
import { photo } from "./config";

const ICONS: Record<IconKey, typeof Fish> = {
  fish: Fish, flame: Flame, soup: Soup, pizza: Pizza, beef: Beef, salad: Salad, sparkles: Sparkles, pencil: Pencil,
  cup: CupSoda, coffee: Coffee, leaf: Leaf, citrus: Citrus, water: GlassWater,
  flower: Flower2, gem: Gem, heartbeat: Heart, gift: Gift, bag: ShoppingBag,
  cafe: Coffee, wine: Wine, film: Film, walk: Footprints, camera: Camera, waves: Waves, plane: Plane, pin: MapPin,
};

export function Icon({ k, className = "h-5 w-5" }: { k: IconKey; className?: string }) {
  const I = ICONS[k] ?? Sparkles;
  return <I className={className} strokeWidth={1.5} aria-hidden />;
}

/** Ảnh thật nếu có; nếu thiếu file vẫn hiện một khung kem đẹp, trang không bao giờ "vỡ". */
export function Photo({ name, position = "50% 50%", className = "", alt = "" }: { name: string; position?: string; className?: string; alt?: string }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-lt-beige to-lt-blush ${className}`}>
      {!bad && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo(name)}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setBad(true)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      )}
      {bad && <Heart className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-lt-coffee/40" strokeWidth={1} aria-hidden />}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lt-coffee">{children}</p>;
}

export function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-serif text-[1.9rem] font-medium leading-[1.15] text-lt-brown sm:text-4xl ${className}`}>{children}</h2>;
}

export function Script({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-script text-lt-wine ${className}`}>{children}</span>;
}

export function Btn({
  children, onClick, variant = "primary", disabled, className = "", type = "button",
}: { children: ReactNode; onClick?: () => void; variant?: "primary" | "ghost" | "soft"; disabled?: boolean; className?: string; type?: "button" | "submit" }) {
  const v =
    variant === "primary"
      ? "bg-lt-brown text-lt-cream shadow-[0_12px_26px_-12px_rgba(74,47,37,0.7)] hover:bg-[#5b3b2f]"
      : variant === "soft"
        ? "border border-lt-gold/60 bg-lt-paper text-lt-brown hover:bg-lt-beige/50"
        : "text-lt-coffee underline-offset-4 hover:underline";
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`}
    >
      {children}
    </button>
  );
}

/** Chip chọn nhiều, có dấu tích. */
export function Chip({ opt, on, onClick }: { opt: Opt; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`group flex min-h-[3.25rem] items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[15px] transition active:scale-[0.98] ${
        on ? "border-lt-gold bg-lt-brown text-lt-cream shadow-[0_10px_22px_-14px_rgba(74,47,37,0.8)]" : "border-lt-beige bg-lt-paper text-lt-brown hover:border-lt-gold/70"
      }`}
    >
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${on ? "bg-lt-gold/25 text-lt-gold" : "bg-lt-beige/60 text-lt-coffee"}`}>
        {on ? <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden /> : <Icon k={opt.icon} className="h-4 w-4" />}
      </span>
      <span className="leading-tight">{opt.label}</span>
    </button>
  );
}

export function OtherField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <motion.input
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      type="text"
      value={value}
      maxLength={120}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="w-full rounded-2xl border border-lt-gold/50 bg-lt-paper px-4 py-3.5 text-[16px] text-lt-brown placeholder:text-lt-muted/70 focus:border-lt-gold focus:outline-none focus:ring-4 focus:ring-lt-gold/20"
    />
  );
}

/** Thẻ polaroid lật được. */
export function Polaroid({
  photoName, position, kicker, caption, back, flipped, onFlip, tilt = 0,
}: { photoName: string; position: string; kicker: string; caption: string; back: string; flipped: boolean; onFlip: () => void; tilt?: number }) {
  return (
    <div className="lt-flip" style={{ transform: `rotate(${tilt}deg)` }}>
      <button
        type="button"
        onClick={onFlip}
        aria-label={flipped ? `${kicker}: lật lại` : `${kicker}: lật thẻ`}
        className="relative block aspect-[3/4] w-full text-left"
      >
        <div className="lt-flip-inner absolute inset-0" data-flipped={flipped}>
          <div className="lt-face lt-paper absolute inset-0 flex flex-col rounded-[6px] p-2.5 pb-3">
            <Photo name={photoName} position={position} className="min-h-0 flex-1 rounded-[3px]" />
            <div className="px-1 pt-2.5 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lt-coffee">{kicker}</p>
              <p className="mt-0.5 font-script text-xl leading-tight text-lt-wine">{caption}</p>
            </div>
            {!flipped && <span className="pointer-events-none absolute right-3.5 top-3.5 rounded-full bg-lt-paper/85 px-2 py-0.5 text-[10px] font-semibold text-lt-coffee">chạm để lật</span>}
          </div>
          <div className="lt-face lt-paper absolute inset-0 flex rotate-y-180 flex-col justify-center rounded-[6px] p-5 text-center" style={{ transform: "rotateY(180deg)" }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lt-coffee">{kicker}</p>
            <p className="mt-3 font-serif text-[1.05rem] italic leading-relaxed text-lt-brown">{back}</p>
            <Heart className="mx-auto mt-4 h-4 w-4 text-lt-wine/70" strokeWidth={1.5} aria-hidden />
          </div>
        </div>
      </button>
    </div>
  );
}

/** Thẻ cào: cào bằng ngón tay/chuột, hoặc bấm "Mở nhanh" nếu không tiện cào. */
export function ScratchCard({
  kicker, text, revealed, onReveal,
}: { kicker: string; text: string; revealed: boolean; onReveal: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(revealed);
  const reduce = useReducedMotion();
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => setDone(revealed), [revealed]);

  useEffect(() => {
    const c = ref.current;
    if (!c || done) return;
    const paint = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.max(1, Math.round(r.width * dpr));
      c.height = Math.max(1, Math.round(r.height * dpr));
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const g = ctx.createLinearGradient(0, 0, c.width, c.height);
      g.addColorStop(0, "#D9BE8A");
      g.addColorStop(0.5, "#EAD7AE");
      g.addColorStop(1, "#C8A15F");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(74,47,37,0.35)";
      ctx.font = `600 ${14 * dpr}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("cào nhẹ ở đây", c.width / 2, c.height / 2 + 5 * dpr);
    };
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, [done]);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const r = c.getBoundingClientRect();
    const k = c.width / r.width;
    const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    const from = last.current ?? { x, y };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 44 * k;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    last.current = { x, y };
  };
  const check = () => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] < 40) clear++;
    }
    if (clear / total > 0.42) {
      setDone(true);
      onReveal();
    }
  };

  return (
    <div className="lt-paper relative overflow-hidden rounded-2xl p-1.5">
      <div className="relative min-h-[8.5rem] rounded-xl bg-lt-cream px-5 py-5 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lt-coffee">{kicker}</p>
        <p className="mt-2 font-serif text-[1.02rem] italic leading-relaxed text-lt-brown">{text}</p>
        {!done && (
          <canvas
            ref={ref}
            aria-label={`Thẻ cào: ${kicker}`}
            className="absolute inset-0 h-full w-full cursor-pointer rounded-xl"
            style={{ touchAction: "none" }}
            onPointerDown={(e) => {
              drawing.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratch(e);
            }}
            onPointerMove={(e) => drawing.current && scratch(e)}
            onPointerUp={() => {
              drawing.current = false;
              last.current = null;
              check();
            }}
            onPointerCancel={() => { drawing.current = false; last.current = null; }}
          />
        )}
      </div>
      {!done && (
        <button
          type="button"
          onClick={() => {
            setDone(true);
            onReveal();
          }}
          className="mt-1.5 w-full py-1.5 text-center text-xs font-semibold text-lt-coffee underline-offset-4 hover:underline"
        >
          {reduce ? "Mở thẻ" : "Mở nhanh"}
        </button>
      )}
    </div>
  );
}
