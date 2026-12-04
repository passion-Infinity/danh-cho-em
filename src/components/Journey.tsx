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
import Hook from "@/components/act1/Hook";
import Gifts from "@/components/act3/Gifts";
import Ritual from "@/components/act2/Ritual";
import Pass from "@/components/act4/Pass";

const WARMTH: Record<Stage, number> = { lock: 0, hook: 0.15, ritual: 0.6, gifts: 0.85, pass: 1 };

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
    else if (loaded.stage === "lock") loaded.stage = "hook";
    if (loaded.stage === "pass" && !loaded.date) loaded.stage = "gifts";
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
            go("hook");
          }}
        />
      );
      break;
    case "hook":
      view = (
        <Hook
          key="hook"
          onDodge={(n) => update((d) => void (d.dodges = Math.max(d.dodges, n)))}
          onListen={() =>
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
          onDone={() => go("gifts")}
        />
      );
      break;
    case "gifts":
      view = (
        <Gifts
          key="gifts"
          opened={j.opened}
          wish={j.wish}
          onOpen={(i) => update((d) => void (d.opened = d.opened.includes(i) ? d.opened : [...d.opened, i]))}
          onWish={(t) => update((d) => void (d.wish = t))}
          onSeal={() =>
            update((d) => {
              d.date = siteConfig.inviteDate;
              d.acceptedAt ??= new Date().toISOString();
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
