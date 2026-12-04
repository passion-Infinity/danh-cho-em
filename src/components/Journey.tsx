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
import Ritual from "@/components/act2/Ritual";
import Game from "@/components/act3/Game";
import Ticket from "@/components/act4/Ticket";

export default function Journey() {
  const [j, setJ] = useState<J | null>(null);
  const ref = useRef<J | null>(null);
  const [host, setHost] = useState(false);
  const [tools, setTools] = useState(false);
  /** Kinds being delivered right now, so the same message can never go out twice at once. */
  const inflight = useRef<Set<Kind>>(new Set());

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
    else if (loaded.stage === "lock") loaded.stage = "ritual";
    ref.current = loaded;
    setJ(loaded);
    const key = q.get("key");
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
  const deliver = useCallback(
    async (kind: Kind) => {
      if (inflight.current.has(kind)) return;
      inflight.current.add(kind);
      const delays = [0, 8000, 30000, 90000, 240000];
      try {
        for (const wait of delays) {
          if (wait) await new Promise((r) => window.setTimeout(r, wait));
          const cur = ref.current;
          if (!cur) return;
          const res = await sendSecretSurvey(cur, kind, new Set(cur.sentTo));
          if (res.sent.length) update((d) => void (d.sentTo = Array.from(new Set([...d.sentTo, ...res.sent]))));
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
            go("ritual");
          }}
        />
      );
      break;
    case "ritual":
      view = (
        <Ritual
          key="ritual"
          onOpened={() => update((d) => void ((d.startedAt ??= new Date().toISOString()), (d.blow ??= "tap")))}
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
          accepted={!!j.acceptedAt}
          storageFailed={j.storageFailed}
          onConfirm={() => update((d) => void (d.acceptedAt ??= new Date().toISOString()))}
        />
      );
  }

  const left = configuredChannels().length
    ? `${j.sentTo.length} đã gửi / ${configuredChannels().length * ((j.surveyAt ? 1 : 0) + (j.acceptedAt ? 1 : 0))}`
    : "chưa cấu hình kênh nhận";

  return (
    <>
      <Ambience />
      {j.stage !== "lock" && <MusicButton />}
      <AnimatePresence mode="wait">{view}</AnimatePresence>
      {host && (
        <p className="fixed left-3 top-4 z-40 rounded-full border border-milk bg-paper/90 px-2.5 py-1 text-[10px] text-muted">
          Gửi ngầm: {left}
        </p>
      )}
    </>
  );
}
