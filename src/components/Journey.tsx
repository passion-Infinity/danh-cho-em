"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { isUnlocked, loadJourney, markUnlocked, saveJourney, type Journey as J, type Stage } from "@/lib/journey";
import { sendAnswers } from "@/lib/notify";
import { music } from "@/lib/music";
import Ambience from "@/components/ui/Ambience";
import MusicButton from "@/components/ui/MusicButton";
import LockScreen from "@/components/act1/LockScreen";
import Teaser from "@/components/act1/Teaser";
import Ritual from "@/components/act2/Ritual";
import Polaroids from "@/components/act3/Polaroids";
import BlindBoxes from "@/components/act3/BlindBoxes";
import ScratchCard from "@/components/act3/ScratchCard";
import Rsvp from "@/components/act4/Rsvp";
import Details from "@/components/act4/Details";
import Pass from "@/components/act4/Pass";

const WARMTH: Record<Stage, number> = { lock: 0, teaser: 0.1, ritual: 0.5, memories: 0.6, boxes: 0.8, scratch: 0.8, rsvp: 0.9, details: 1, pass: 1 };

export default function Journey() {
  const [j, setJ] = useState<J | null>(null);
  const ref = useRef<J | null>(null);
  const [host, setHost] = useState(false);
  const [mail, setMail] = useState<"idle" | "sending" | "ok" | "fail">("idle");

  const update = useCallback((fn: (d: J) => void) => {
    const base = ref.current;
    if (!base) return;
    const next: J = { ...base };
    fn(next);
    if (!saveJourney(next)) next.storageFailed = true;
    ref.current = next;
    setJ(next);
  }, []);

  // initial load
  useEffect(() => {
    // host tool: ?key=<preview.key>&reset=1 wipes saved progress on this device so you can replay from the start
    const q = new URLSearchParams(window.location.search);
    if (siteConfig.preview.enabled && q.get("key") === siteConfig.preview.key && q.get("reset") === "1") {
      try {
        window.localStorage.removeItem(siteConfig.storageKey);
        window.localStorage.removeItem(`${siteConfig.storageKey}:unlocked`);
      } catch {
        /* ignore */
      }
      window.history.replaceState(null, "", `${window.location.pathname}?key=${encodeURIComponent(siteConfig.preview.key)}`);
    }
    const loaded = loadJourney();
    const gate = siteConfig.access.enabled && !isUnlocked();
    if (gate) loaded.stage = "lock";
    else if (loaded.stage === "lock") loaded.stage = "teaser";
    if (loaded.stage === "pass" && !loaded.date) loaded.stage = "rsvp";
    ref.current = loaded;
    setJ(loaded);
    const key = new URLSearchParams(window.location.search).get("key");
    setHost(siteConfig.preview.enabled && !!key && key === siteConfig.preview.key);
  }, []);

  // music starts on her first touch anywhere (browsers forbid sound before a gesture)
  useEffect(() => {
    const kick = () => {
      if (ref.current?.stage !== "lock") void music.start();
      window.removeEventListener("pointerdown", kick);
    };
    window.addEventListener("pointerdown", kick);
    return () => window.removeEventListener("pointerdown", kick);
  }, []);

  const go = (stage: Stage) => update((d) => void (d.stage = stage));

  // silent, patient email delivery (retries while the pass is open)
  const jdate = j?.date;
  const notified = j?.notified;
  useEffect(() => {
    if (!jdate || notified || !ref.current?.acceptedAt || ref.current.stage !== "pass") return;
    let cancelled = false;
    let attempt = 0;
    const delays = [0, 8000, 30000, 90000, 240000];
    const run = async () => {
      if (cancelled || !ref.current) return;
      setMail("sending");
      const ok = await sendAnswers(ref.current);
      if (cancelled) return;
      if (ok) {
        setMail("ok");
        update((d) => void (d.notified = true));
      } else {
        setMail("fail");
        if (++attempt < delays.length) window.setTimeout(run, delays[attempt]);
      }
    };
    const t = window.setTimeout(run, delays[0]);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [jdate, notified, j?.stage, update]);

  if (!j) return <div className="min-h-[100dvh]" aria-hidden />;

  let view: React.ReactNode = null;
  switch (j.stage) {
    case "lock":
      view = (
        <LockScreen
          key="lock"
          onUnlock={() => {
            markUnlocked();
            void music.start();
            go("teaser");
          }}
        />
      );
      break;
    case "teaser":
      view = (
        <Teaser
          key="teaser"
          onIgnite={() =>
            update((d) => {
              d.startedAt ??= new Date().toISOString();
              d.stage = "ritual";
            })
          }
        />
      );
      break;
    case "ritual":
      view = (
        <Ritual
          key="ritual"
          onBlown={(how) => update((d) => void (d.blow ??= how))}
          onDone={() => go("memories")}
        />
      );
      break;
    case "memories":
      view = (
        <Polaroids
          key="memories"
          seen={j.keepsakesSeen}
          onSeen={(id) => update((d) => void (d.keepsakesSeen = Array.from(new Set([...d.keepsakesSeen, id]))))}
 onDone={() => go("boxes")}
        />
      );
      break;
    case "boxes":
      view = (
        <BlindBoxes
          key="boxes"
          answers={j.boxes}
          order={j.boxOrder}
          onOpen={(i) => update((d) => void (d.boxOrder = d.boxOrder.includes(i) ? d.boxOrder : [...d.boxOrder, i]))}
          onSave={(i, pick, note) => update((d) => void (d.boxes = d.boxes.map((b, k) => (k === i ? { pick, note, done: true } : b))))}
          onDone={() => go("scratch")}
        />
      );
      break;
    case "scratch":
      view = (
        <ScratchCard
          key="scratch"
          revealed={!!j.scratchedAt}
          onReveal={() => update((d) => void (d.scratchedAt ??= new Date().toISOString()))}
          onDone={() => go("rsvp")}
        />
      );
      break;
    case "rsvp":
      view = (
        <Rsvp
          key="rsvp"
          onDodge={(n, first) => update((d) => {
            d.dodges = Math.max(d.dodges, n);
            d.firstReach ??= first;
          })}
          onAccept={(r) =>
            update((d) => {
              d.dodges = Math.max(d.dodges, r.dodges);
              d.firstReach ??= r.firstReach;
              d.date = r.date;
              d.dateChoice = r.dateChoice;
              d.acceptedAt ??= new Date().toISOString();
              d.stage = "details";
            })
          }
        />
      );
      break;
    case "details":
      view = (
        <Details
          key="details"
          onSubmit={(r) =>
            update((d) => {
              d.foods = r.foods;
              d.mood = r.mood;
              d.winter = r.winter;
              d.joy = r.joy;
              d.note = r.note;
              d.savedAt = new Date().toISOString();
              d.stage = "pass";
            })
          }
        />
      );
      break;
    case "pass":
      view = (
        <Pass
          key="pass"
          date={j.date ?? siteConfig.inviteDate}
          storageFailed={j.storageFailed}
          hostNote={host ? `Mail: ${j.notified ? "đã gửi ✓" : mail === "sending" ? "đang gửi…" : mail === "fail" ? "chưa gửi được, đang thử lại" : "chờ gửi"}` : undefined}
        />
      );
  }

  return (
    <>
      <Ambience warmth={WARMTH[j.stage]} />
      {j.stage !== "lock" && <MusicButton />}
      <AnimatePresence mode="wait">{view}</AnimatePresence>
    </>
  );
}
