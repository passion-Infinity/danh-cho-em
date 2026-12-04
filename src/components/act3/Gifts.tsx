"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { copy } from "@/config/copy";
import { displayName, siteConfig } from "@/config/site";
import { formatLong } from "@/lib/date";
import { music } from "@/lib/music";
import Button from "@/components/ui/Button";
import Celebration from "@/components/ui/Celebration";
import Stage, { Eyebrow, Title } from "@/components/ui/Stage";

const ICONS = ["🤗", "🌠", "🎟️"];
const hide = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" } as const;

type Props = {
  opened: number[];
  wish: string;
  onOpen: (i: number) => void;
  onWish: (text: string) => void;
  onSeal: () => void;
};

/** Step 4: three secret cards, opened one after another. The last one is the date ticket. */
export default function Gifts({ opened, wish, onOpen, onWish, onSeal }: Props) {
  const reduce = useReducedMotion();
  const [burst, setBurst] = useState(0);
  const [sealing, setSealing] = useState(false);
  const c = copy.gifts;
  const all = [0, 1, 2].every((i) => opened.includes(i));
  const next = [0, 1, 2].find((i) => !opened.includes(i));

  const open = (i: number) => {
    if (opened.includes(i) || i !== next) return;
    music.sparkle();
    setBurst((b) => b + 1);
    onOpen(i);
  };

  const seal = () => {
    if (sealing) return;
    setSealing(true);
    setBurst((b) => b + 1);
    window.setTimeout(onSeal, reduce ? 300 : 1700);
  };

  return (
    <Stage label="Quà của bé iu" className="!justify-start">
      <Celebration trigger={burst} fireworks={sealing} />
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Title>{c.title}</Title>
      <p className="mt-2 text-[15px] text-muted">{c.sub}</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-caramel" role="status">
        {c.progress(opened.length)}
      </p>

      <ol className="mt-6 w-full space-y-5">
        {c.cards.map((card, i) => {
          const isOpen = opened.includes(i);
          const locked = !isOpen && i !== next;
          return (
            <li key={card.title} style={{ perspective: 1100 }}>
              <motion.div
                initial={false}
                animate={{ rotateY: isOpen ? 180 : 0 }}
                transition={{ duration: reduce ? 0.01 : 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* front: still a secret */}
                <button
                  type="button"
                  disabled={locked || isOpen}
                  onClick={() => open(i)}
                  aria-label={locked ? c.locked : `${card.kicker}. ${c.tapToOpen}`}
                  className="card-surface relative flex min-h-[8.5rem] flex-col items-center justify-center rounded-3xl border border-gold-500/40 px-5 py-6 text-center transition-opacity disabled:cursor-default"
                  style={{ ...hide, gridArea: "1 / 1", opacity: locked ? 0.55 : 1 }}
                >
                  <span className="absolute right-4 top-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-caramel">
                    {i + 1}/3
                  </span>
                  <span className="text-4xl" aria-hidden>
                    {locked ? <Lock className="mx-auto h-8 w-8 text-muted" /> : ICONS[i]}
                  </span>
                  <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-caramel">{card.kicker}</span>
                  <span className="mt-1 text-sm text-muted">{locked ? c.locked : c.tapToOpen}</span>
                </button>

                {/* back: the gift */}
                <div
                  className={`relative flex flex-col items-center rounded-3xl border border-gold-400/60 px-5 py-6 text-center shadow-glow ${
                    i === 2 ? "bg-gradient-to-b from-[#2a2038] to-[#14111f]" : "bg-gradient-to-b from-[#2b2236] to-[#171322]"
                  }`}
                  style={{ ...hide, gridArea: "1 / 1", transform: "rotateY(180deg)" }}
                  aria-hidden={!isOpen}
                >
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold-400/15 px-2 py-0.5 text-[10px] font-semibold text-gold-300">
                    <Check className="h-3 w-3" aria-hidden /> {c.opened}
                  </span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-caramel">{card.kicker}</p>
                  <h2 className="gold-text mt-2 font-display text-[1.55rem] font-semibold italic leading-tight">{card.title}</h2>
                  <p className="mt-2 font-display text-[1.05rem] leading-snug text-mocha">{card.text}</p>

                  {i === 1 && "wishLabel" in card && (
                    <label className="mt-4 block w-full text-left text-xs text-muted">
                      {card.wishLabel}
                      <textarea
                        value={wish}
                        onChange={(e) => onWish(e.target.value)}
                        maxLength={600}
                        rows={2}
                        placeholder={card.wishPlaceholder}
                        tabIndex={isOpen ? 0 : -1}
                        className="field mt-1 w-full resize-none text-[16px]"
                      />
                    </label>
                  )}

                  {i === 2 && "admit" in card && <TicketBody admit={card.admit} />}
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex w-full flex-col items-center">
        <Button onClick={seal} disabled={!all || sealing} className="w-full max-w-xs">
          {c.seal}
        </Button>
        {!all && <p className="mt-3 text-xs text-muted">{c.sealHint}</p>}
      </div>
    </Stage>
  );
}

function TicketBody({ admit }: { admit: string }) {
  const t = copy.gifts.ticket;
  const s = siteConfig.secret;
  const rows: [string, string][] = [
    [t.when, `${formatLong(siteConfig.inviteDate)} · ${siteConfig.startTime}`],
    [t.where, s.place],
    [t.dress, s.dressCode],
    [t.pickup, s.pickup],
  ];
  return (
    <div className="mt-4 w-full">
      <div className="relative my-3 border-t border-dashed border-gold-500/50" aria-hidden>
        <span className="absolute -left-8 -top-3 h-6 w-6 rounded-full bg-cream" />
        <span className="absolute -right-8 -top-3 h-6 w-6 rounded-full bg-cream" />
      </div>
      <p className="text-[11px] font-semibold tracking-[0.35em] text-gold-300">{admit} · {displayName.her().toUpperCase()} ♡ {displayName.him().toUpperCase()}</p>
      <dl className="mt-3 space-y-2.5 text-left">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">{k}</dt>
            <dd className="font-display text-base leading-snug text-mocha">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
