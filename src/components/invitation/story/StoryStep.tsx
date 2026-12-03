"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { storyConfig as story } from "@/config/story";
import Button from "../../ui/Button";
import Celebration from "../../ui/Celebration";
import HeartBurst from "../../ui/HeartBurst";
import DriveOff from "./DriveOff";
import RunawayButton from "./RunawayButton";
import Typewriter from "./Typewriter";
import UTurnCar from "./UTurnCar";

type Phase = "ask" | "twist";
const ease = [0.22, 1, 0.36, 1] as const;

export default function StoryStep({ onDone }: { onDone: (picks: string[]) => void }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("ask");
  const [picked, setPicked] = useState<0 | 1>(0);
  const [asked, setAsked] = useState(false);
  const [confetti, setConfetti] = useState(0);
  const picks = useRef<string[]>([]);
  const [driving, setDriving] = useState(false);

  const scene = story.scenes[i]; // undefined once we reach the finale
  const total = story.scenes.length;
  const fast = reduce ? 0.2 : 1;

  const choose = (n: 0 | 1, note = "") => {
    if (scene) picks.current[i] = `${scene.chapter}: ${scene.choices[n]}${note}`;
    setPicked(n);
    setPhase("twist");
    if (scene?.kind === "stamp") window.setTimeout(() => setConfetti((c) => c + 1), 650 * fast);
    if (scene?.kind === "runaway") window.setTimeout(() => setConfetti((c) => c + 1), 300);
  };

  const next = () => {
    setPhase("ask");
    setAsked(false);
    setPicked(0);
    setI((v) => v + 1);
    if (i + 1 >= total) window.setTimeout(() => setConfetti((c) => c + 1), 500);
    window.scrollTo({ top: 0 });
  };

  // How long before the twist text / next button appear, per effect
  const twistDelay = scene?.kind === "uturn" ? 3.7 : scene?.kind === "stamp" ? 1.1 : 0.4;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-6 pb-10 pt-6"
    >
      <Celebration trigger={confetti} fireworks={false} />
      {driving && <DriveOff text={story.finale.vroom} onDone={() => onDone(picks.current.filter(Boolean))} />}

      <header className="flex h-11 items-center justify-between">
        <div className="flex items-center gap-1.5" aria-label={`Chapter ${Math.min(i + 1, total)} of ${total}`}>
          {Array.from({ length: total }, (_, k) => (
            <span
              key={k}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                k === i ? "w-6 bg-caramel" : k < i ? "w-1.5 bg-caramel/60" : "w-1.5 bg-milk"
              }`}
            />
          ))}
        </div>
        {scene && (
          <button
            type="button"
            onClick={() => onDone(["Skipped the story"])}
            className="min-h-[44px] rounded-full px-3 text-sm text-muted transition hover:bg-champagne/60 hover:text-mocha"
          >
            {story.skip}
          </button>
        )}
      </header>

      <div className="flex flex-1 flex-col justify-center py-8 text-center">
        <AnimatePresence mode="wait">
          {scene ? (
            <motion.div
              key={`${i}-${phase}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease }}
            >
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-caramel">{scene.chapter}</p>

              {phase === "ask" ? (
                <>
                  <Typewriter
                    key={i}
                    text={scene.narration}
                    onDone={() => setAsked(true)}
                    className="mx-auto min-h-[7.5rem] max-w-md font-display text-[1.6rem] italic leading-snug text-mocha sm:text-3xl"
                  />
                  <motion.div
                    initial={false}
                    animate={{ opacity: asked ? 1 : 0, y: asked ? 0 : 10 }}
                    transition={{ duration: 0.6 }}
                    style={{ pointerEvents: asked ? "auto" : "none" }}
                    aria-hidden={!asked}
                  >
                    <h1 className="mt-7 font-display text-3xl font-medium leading-tight sm:text-4xl">
                      {scene.question}
                    </h1>
                    <div className="mt-7 flex min-h-[10rem] flex-col items-center gap-3">
                      {scene.kind === "runaway" ? (
                        <>
                          <RunawayButton
                            mode="react"
                            variant="soft"
                            emoji="👑"
                            labels={scene.reactLabels ?? [scene.choices[0]]}
                            disabled={!asked}
                            onDone={(n) => choose(0, n ? ` (egged on by the button ${n}x)` : "")}
                          />
                          <RunawayButton
                            mode="run"
                            labels={scene.dodgeLabels ?? [scene.choices[1]]}
                            disabled={!asked}
                            onDone={(n) => choose(1, ` (button dodged her ${n}x)`)}
                          />
                        </>
                      ) : (
                        <>
                          <Button variant="soft" tabIndex={asked ? 0 : -1} onClick={() => choose(0)}>
                            {scene.choices[0]}
                          </Button>
                          <Button variant="ghost" tabIndex={asked ? 0 : -1} onClick={() => choose(1)}>
                            {scene.choices[1]}
                          </Button>
                        </>
                      )}
                    </div>
                  </motion.div>
                </>
              ) : (
                <div aria-live="polite">
                  <p className="mb-5 text-sm text-muted">
                    You chose: <span className="font-medium text-mocha">{scene.choices[picked]}</span>
                  </p>

                  {scene.kind === "stamp" && (
                    <div className="relative mx-auto flex h-36 items-center justify-center">
                      <motion.div
                        initial={reduce ? false : { scale: 3.2, rotate: -22, opacity: 0 }}
                        animate={{ scale: 1, rotate: -8, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.25 }}
                        className="rounded-xl border-4 border-caramel px-5 py-3 font-display text-3xl font-semibold uppercase tracking-wider text-caramel sm:text-4xl"
                        style={{ boxShadow: "inset 0 0 0 2px rgba(167,123,85,0.25)" }}
                      >
                        {scene.stamp}
                      </motion.div>
                      <motion.div
                        aria-hidden
                        className="absolute inset-0"
                        initial={false}
                        animate={reduce ? undefined : { x: [0, -7, 6, -4, 2, 0] }}
                        transition={{ delay: 0.5, duration: 0.45 }}
                      />
                      <HeartBurst count={10} />
                    </div>
                  )}

                  {scene.kind === "uturn" && <UTurnCar />}

                  {scene.kind === "runaway" && (
                    <div className="relative mx-auto flex h-24 items-center justify-center text-6xl">
                      <motion.span
                        initial={{ scale: 0.3, rotate: -20 }}
                        animate={{ scale: [0.3, 1.3, 1], rotate: [-20, 10, 0] }}
                        transition={{ duration: 0.7 }}
                      >
                        😋
                      </motion.span>
                      <HeartBurst count={8} />
                    </div>
                  )}

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: twistDelay * fast, duration: 0.7 }}
                    className="mx-auto mt-6 max-w-md font-display text-2xl italic leading-snug text-mocha sm:text-3xl"
                  >
                    {scene.twists[picked]}
                  </motion.p>
                  <motion.div
                    className="mt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: (twistDelay + 1.3) * fast, duration: 0.6 }}
                  >
                    <Button onClick={next}>{story.next}</Button>
                  </motion.div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="finale"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-caramel">
                {story.finale.chapter}
              </p>
              <div className="relative mx-auto mb-2 flex h-20 items-center justify-center text-5xl" aria-hidden>
                <motion.span
                  animate={reduce ? undefined : { rotate: [0, -12, 12, -8, 0], scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }}
                >
                  🚗
                </motion.span>
              </div>
              <h1 className="font-display text-3xl font-medium leading-tight sm:text-4xl">{story.finale.title}</h1>
              <p className="mx-auto mt-5 max-w-md font-display text-2xl italic leading-snug text-caramel">
                {story.finale.message}
              </p>
              <div className="mt-9">
                <Button onClick={() => setDriving(true)}>{story.finale.button}</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
