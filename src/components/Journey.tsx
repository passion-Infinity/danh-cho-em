"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { isUnlocked, loadJourney, markUnlocked, saveJourney, type Journey as J, type Stage } from "@/lib/journey";
import { configuredChannels, sendSecretSurvey, type Kind } from "@/lib/notify";
import { music } from "@/lib/music";
import HostTools from "@/components/HostTools";
import Ambience from "@/components/ui/Ambience";
import MusicButton from "@/components/ui/MusicButton";
import LockScreen from "@/components/act1/LockScreen";
import Hook from "@/components/act1/Hook";
import Game from "@/components/act3/Game";
import Ticket from "@/components/act4/Ticket";
import Ritual from "@/components/act2/Ritual";
import Pass from "@/components/act4/Pass";

const WARMTH: Record<Stage, number> = { lock: 0, hook: 0.15, ritual: 0.6, game: 0.8, ticket: 0.9, pass: 1 };

export default function Journey() {
  const [j, setJ] = useState<J | null>(null);
  const ref = useRef<J | null>(null);
  const [host, setHost] = useState(false);
  const [tools, setTools] = useState(false);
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
    if (loaded.stage === "pass" && !loaded.date) loaded.stage = "ticket";
    ref.current = loaded;
    setJ(loaded);
    const key = new URLSearchParams(window.location.search).get("key");
    const isHost = siteConfig.preview.enabled && !!key && key === siteConfig.preview.key;
    setHost(isHost);
    setTools(isHost && q.get("chatid") === "1");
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

  /**
   * Silent, patient delivery. Runs on its own (never cancelled by re-renders), retries quietly,
   * and remembers per channel what already arrived, so nothing is ever sent twice.
   */
  const inflight = useRef<Set<Kind>>(new Set());
  const deliver = useCallback(
    async (kind: Kind) => {
      if (inflight.current.has(kind)) return;
      inflight.current.add(kind);
      try {
        for (const wait of [0, 8000, 30000, 90000, 240000]) {
          if (wait) await new Promise((r) => window.setTimeout(r, wait));
          const cur = ref.current;
          if (!cur) return;
          const res = await sendSecretSurvey(cur, kind, new Set(cur.sentTo));
          if (res.sent.length) update((d) => void (d.sentTo = Array.from(new Set([...d.sentTo, ...res.sent]))));
          setMail(res.complete ? "ok" : "fail");
          if (res.complete) return;
        }
      } finally {
        inflight.current.delete(kind);
      }
    },
    [update],
  );
  const surveyAt = j?.surveyAt;
  const acceptedAt = j?.acceptedAt;
  useEffect(() => {
    const sent = new Set(ref.current?.sentTo ?? []);
    const channels = configuredChannels();
    const pending = (k: Kind) => channels.some((c) => !sent.has(`${k}:${c}`));
    if (surveyAt && pending("survey")) void deliver("survey");
    if (acceptedAt && pending("accept")) void deliver("accept");
  }, [surveyAt, acceptedAt, deliver]);

  if (!j) return <div className="min-h-[100dvh]" aria-hidden />;
  if (tools) return <HostTools />;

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
          onDone={() => go("game")}
        />
      );
      break;
    case "game":
      view = (
        <Game
          key="game"
          answers={j.game}
          onChange={(i, a) => update((d) => void (d.game = d.game.map((x, k) => (k === i ? a : x))))}
          onLock={() =>
            update((d) => {
              d.surveyAt ??= new Date().toISOString();
              d.stage = "ticket";
            })
          }
        />
      );
      break;
    case "ticket":
      view = (
        <Ticket
          key="ticket"
          date={siteConfig.inviteDate}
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
          hostNote={host ? `Mail: ${mail === "fail" ? "chưa gửi được, đang thử lại" : `${j.sentTo.length} tin đã gửi`}` : undefined}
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
