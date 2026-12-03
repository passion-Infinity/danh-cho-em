"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig, type FoodOption } from "@/config/site";
import Button from "../ui/Button";
import EmojiBurst from "../ui/EmojiBurst";
import StepFrame from "../ui/StepFrame";

type Props = {
  /** Called every time she settles a duel (used for "first instinct" tracking). */
  onPick: (winnerId: string) => void;
  /** Called once with [champion, runner-up] and the list of duel results. */
  onComplete: (foods: string[], duels: string[]) => void;
  onNext: () => void;
  onBack: () => void;
  stepInfo: { step: number; total: number };
};

const shuffle = <T,>(items: readonly T[]): T[] => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * Dinner as a knockout tournament: 8 dishes, 7 head-to-head duels.
 * One go only: there is deliberately no undo. The winner and runner-up become
 * her answer; every duel result is kept so the host sees her real ranking.
 */
export default function FoodBracket({ onPick, onComplete, onNext, onBack, stepInfo }: Props) {
  const c = siteConfig.copy.food;
  const reduce = useReducedMotion();

  const [contenders, setContenders] = useState<FoodOption[]>(() => shuffle(siteConfig.foods));
  const [winners, setWinners] = useState<FoodOption[]>([]);
  const [pair, setPair] = useState(0);
  const [duels, setDuels] = useState<string[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const [champion, setChampion] = useState<{ win: FoodOption; runner: FoodOption } | null>(null);
  const locked = useRef(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const total = contenders.length / 2;
  const a = contenders[pair * 2];
  const b = contenders[pair * 2 + 1];
  const roundName = c.rounds[String(contenders.length)] ?? "";

  const pick = (win: FoodOption, lose: FoodOption) => {
    if (locked.current) return;
    locked.current = true;
    setChosen(win.id);
    setBurst((n) => n + 1);
    onPick(win.id);
    const nextDuels = [...duels, `${win.label} over ${lose.label}`];
    setDuels(nextDuels);

    timer.current = window.setTimeout(
      () => {
        const nextWinners = [...winners, win];
        if (contenders.length === 2) {
          setChampion({ win, runner: lose });
          onComplete([win.id, lose.id], nextDuels);
        } else if (pair + 1 < total) {
          setWinners(nextWinners);
          setPair(pair + 1);
        } else {
          setContenders(nextWinners);
          setWinners([]);
          setPair(0);
        }
        setChosen(null);
        locked.current = false;
      },
      reduce ? 700 : 1250,
    );
  };

  const quip = chosen ? siteConfig.foods.find((f) => f.id === chosen)?.quip : null;

  return (
    <StepFrame
      step={stepInfo.step}
      total={stepInfo.total}
      title={c.headline}
      subtitle={champion ? undefined : c.sub}
      onBack={onBack}
      footer={
        champion ? (
          <Button onClick={onNext}>{c.next} →</Button>
        ) : undefined
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {champion ? (
          <motion.div
            key="champion"
            initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="mx-auto flex max-w-md flex-col items-center text-center"
          >
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-caramel">{c.winner}</p>
            <div className="relative mt-5 flex h-40 w-40 items-center justify-center rounded-full bg-champagne shadow-lift">
              <motion.span
                className="text-7xl"
                animate={reduce ? undefined : { rotate: [0, -10, 10, -6, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.4 }}
              >
                {champion.win.emoji}
              </motion.span>
              <EmojiBurst emoji="✨" burstKey={1} count={9} />
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium">{champion.win.label}</h2>
            <p className="mt-4 font-display text-xl italic leading-snug text-mocha">{champion.win.reaction}</p>
            <p className="mt-4 text-sm text-muted">{c.runnerUp.replace("{name}", champion.runner.label)}</p>
          </motion.div>
        ) : (
          <motion.div
            key={`${contenders.length}-${pair}`}
            initial={reduce ? false : { opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50, transition: { duration: 0.18 } }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="mx-auto max-w-2xl"
          >
            <p className="text-center text-xs font-medium uppercase tracking-[0.28em] text-caramel" aria-live="polite">
              {roundName} · {c.counter.replace("{n}", String(pair + 1)).replace("{total}", String(total))}
            </p>

            <div className="relative mt-5 grid gap-3 sm:grid-cols-2 sm:gap-5">
              {[
                [a, b],
                [b, a],
              ].map(([me, other], i) => {
                const isWinner = chosen === me.id;
                const isLoser = chosen === other.id;
                return (
                  <motion.button
                    key={me.id}
                    type="button"
                    onClick={() => pick(me, other)}
                    disabled={chosen !== null}
                    animate={
                      isWinner
                        ? { scale: 1.05, y: -4 }
                        : isLoser
                          ? { scale: 0.92, opacity: 0.35 }
                          : { scale: 1, y: 0, opacity: 1 }
                    }
                    whileHover={chosen ? undefined : { y: -5 }}
                    whileTap={chosen ? undefined : { scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className={`relative flex min-h-[150px] flex-col items-center rounded-3xl border p-5 text-center transition-colors sm:min-h-[210px] ${
                      isWinner
                        ? "border-caramel bg-champagne shadow-lift"
                        : "border-milk/70 bg-paper/90 shadow-soft hover:border-caramel/60"
                    }`}
                    style={{ order: i }}
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-champagne/70 text-4xl">
                      {me.emoji}
                    </span>
                    <span className="mt-3 font-display text-xl font-semibold leading-tight">{me.label}</span>
                    <span className="mt-1.5 text-[13px] leading-snug text-muted">{me.blurb}</span>
                    {isWinner && <EmojiBurst emoji={me.emoji} burstKey={burst} />}
                  </motion.button>
                );
              })}
              <span
                aria-hidden
                className="absolute left-1/2 top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-mocha text-xs font-semibold tracking-wider text-cream shadow-soft"
              >
                VS
              </span>
            </div>

            <div className="mt-5 h-8 text-center" aria-live="polite">
              <AnimatePresence>
                {quip && (
                  <motion.p
                    key={quip}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-display text-2xl italic text-caramel"
                  >
                    {quip}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </StepFrame>
  );
}
