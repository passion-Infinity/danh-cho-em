"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { isUnlocked, loadJourney, markUnlocked, saveJourney, type Journey as J, type Stage } from "@/lib/journey";
import { configuredChannels } from "@/lib/notify";
import { deliver as sendPlan, type NoteKind } from "@/plan/deliver";
import type { Plan } from "@/plan/state";
import { music } from "@/lib/music";
import HostTools from "@/components/HostTools";
import Ambience from "@/components/ui/Ambience";
import MusicButton from "@/components/ui/MusicButton";
import LockScreen from "@/components/act1/LockScreen";
import Hook from "@/components/act1/Hook";
import Moments from "@/components/chapters/Moments";
import Choices from "@/components/chapters/Choices";
import Tease from "@/components/chapters/Tease";
import Surprises from "@/components/chapters/Surprises";
import Somewhere from "@/components/chapters/Somewhere";
import DatePlan from "@/components/chapters/DatePlan";
import Finale from "@/components/chapters/Finale";
import ChapterBar from "@/components/ui/ChapterBar";
import ChapterFX from "@/components/ui/ChapterFX";
import ChapterIntro from "@/components/ui/ChapterIntro";
import TapSparkles from "@/components/ui/TapSparkles";
import type { EditTarget } from "@/components/chapters/PlanTicket";
import Ritual from "@/components/act2/Ritual";
import Pass from "@/components/act4/Pass";

const WARMTH: Record<Stage, number> = { lock: 0, hook: 0.15, ritual: 0.6, moments: 0.7, choices: 0.75, surprises: 0.8, somewhere: 0.85, date: 0.9, pass: 1 };
const NEXT: Partial<Record<Stage, Stage>> = { ritual: "moments", moments: "choices", choices: "surprises", surprises: "somewhere", somewhere: "date" };
const PREV: Partial<Record<Stage, Stage>> = { moments: "ritual", choices: "moments", surprises: "choices", somewhere: "surprises", date: "somewhere" };

export default function Journey() {
  const [j, setJ] = useState<J | null>(null);
  const ref = useRef<J | null>(null);
  const [host, setHost] = useState(false);
  const [tools, setTools] = useState(false);
  const [mail, setMail] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  /** Đang sửa một mục từ trang tóm tắt: xong thì quay về đó. */
  const [edit, setEdit] = useState<EditTarget | null>(null);
  /** Chương 6 có hai phần: tóm tắt, rồi lá thư cuối. */
  const [finale, setFinale] = useState(false);
  const [tease, setTease] = useState(false);
  const reduceMotion = useReducedMotion();
  /** Màn chào chương đang hiện (mỗi chương chỉ chào một lần mỗi lần mở trang). */
  const [intro, setIntro] = useState<Stage | null>(null);
  const introSeen = useRef<Set<Stage>>(new Set());
  const prevStage = useRef<Stage | null>(null);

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

  const patchPlan = useCallback((p: Partial<Plan> | ((x: Plan) => Partial<Plan>)) => {
    update((d) => void (d.plan = { ...d.plan, ...(typeof p === "function" ? p(d.plan) : p) }));
  }, [update]);

  /**
   * Silent, patient delivery. Runs on its own (never cancelled by re-renders), retries quietly,
   * and remembers per channel what already arrived, so nothing is ever sent twice.
   */
  const inflight = useRef<Set<NoteKind>>(new Set());
  const deliver = useCallback(
    async (kind: NoteKind) => {
      if (inflight.current.has(kind)) return;
      inflight.current.add(kind);
      try {
        for (const wait of [0, 8000, 30000, 90000, 240000]) {
          if (wait) await new Promise((r) => window.setTimeout(r, wait));
          const cur = ref.current;
          if (!cur) return;
          const res = await sendPlan(cur.plan, kind);
          if (res.sent.length) patchPlan((x) => ({ sentTo: Array.from(new Set([...x.sentTo, ...res.sent])) }));
          setMail(res.complete ? "ok" : "fail");
          if (res.complete) return;
        }
      } finally {
        inflight.current.delete(kind);
      }
    },
    [patchPlan],
  );
  const planAt = j?.plan.planAt;
  const confirmedAt = j?.plan.confirmedAt;
  useEffect(() => {
    const sent = new Set(ref.current?.plan.sentTo ?? []);
    const channels = configuredChannels();
    const pending = (k: NoteKind) => channels.some((c) => !sent.has(`${k}:${c}`));
    if (planAt && pending("plan")) void deliver("plan");
    if (confirmedAt && pending("confirm")) void deliver("confirm");
  }, [planAt, confirmedAt, deliver]);

  // vào chương 6 lần đầu thì ghi nhận (để gửi tin "em vừa chọn xong")
  const stageNow = j?.stage;
  useEffect(() => {
    if (stageNow === "date" && !ref.current?.plan.planAt) patchPlan({ planAt: new Date().toISOString() });
  }, [stageNow, patchPlan]);

  useEffect(() => {
    const prev = prevStage.current;
    prevStage.current = stageNow ?? null;
    if (!stageNow || !prev || prev === stageNow || reduceMotion || edit) return;
    if (["moments", "choices", "surprises", "somewhere", "date"].includes(stageNow) && !introSeen.current.has(stageNow)) {
      introSeen.current.add(stageNow);
      setIntro(stageNow);
    }
  }, [stageNow, reduceMotion, edit]);

  // đổi chương thì về đầu trang
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stageNow, finale]);

  const startEdit = (t: EditTarget) => {
    setEdit(t);
    go(t.stage);
  };
  const next = () => {
    if (edit) {
      setEdit(null);
      setFinale(false);
      go("date");
      return;
    }
    const n = NEXT[ref.current?.stage ?? "ritual"];
    if (n) go(n);
  };
  const confirm = () =>
    update((d) => {
      d.plan = { ...d.plan, confirmed: true, confirmedAt: d.plan.confirmedAt ?? new Date().toISOString() };
      d.stage = "pass";
    });
  const back = () => {
    if (edit) { setEdit(null); setFinale(false); go("date"); return; }
    const cur = ref.current?.stage;
    if (cur === "date" && finale) return setFinale(false);
    if (cur === "choices" && tease) return setTease(false);
    if (cur === "pass") return go("date");
    const p = cur && PREV[cur];
    if (p) go(p);
  };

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
          onDone={() => go("moments")}
        />
      );
      break;
    case "moments":
      view = <Moments key="moments" plan={j.plan} onPlan={patchPlan} editing={!!edit} onNext={next} />;
      break;
    case "choices":
      view = tease ? (
        <Tease key="tease" onDone={() => { setTease(false); next(); }} />
      ) : (
        <Choices
          key={`choices-${edit?.sub ?? "all"}`}
          plan={j.plan}
          onPlan={patchPlan}
          only={edit?.stage === "choices" ? edit.sub : undefined}
          onNext={() => (edit ? next() : setTease(true))}
        />
      );
      break;
    case "surprises":
      view = <Surprises key="surprises" plan={j.plan} onPlan={patchPlan} editing={!!edit} onNext={next} />;
      break;
    case "somewhere":
      view = <Somewhere key="somewhere" plan={j.plan} onPlan={patchPlan} editing={!!edit} onNext={next} />;
      break;
    case "date":
      view = finale ? (
        <Finale key="finale" onYes={confirm} />
      ) : (
        <DatePlan key="plan" plan={j.plan} onEdit={startEdit} onNext={() => setFinale(true)} onReview={() => go("ritual")} />
      );
      break;
    case "pass":
      view = (
        <Pass
          key="pass"
          plan={j.plan}
          storageFailed={j.storageFailed}
          hostNote={host ? `Mail: ${mail === "fail" ? "chưa gửi được, đang thử lại" : `${j.plan.sentTo.length} tin đã gửi`}` : undefined}
          onEdit={() => { setFinale(false); go("date"); }}
        />
      );
  }

  return (
    <>
      <Ambience warmth={WARMTH[j.stage]} />
      <ChapterFX stage={j.stage} />
      <TapSparkles />
      {j.stage !== "lock" && <MusicButton />}
      {j.stage !== "lock" && j.stage !== "hook" && j.stage !== "ritual" && <ChapterBar stage={j.stage} onBack={back} />}
      <AnimatePresence mode="wait">{view}</AnimatePresence>
      <AnimatePresence>{intro && <ChapterIntro key={intro} stage={intro} onDone={() => setIntro(null)} />}</AnimatePresence>
    </>
  );
}
