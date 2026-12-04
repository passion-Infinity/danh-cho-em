"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, Volume2, VolumeX } from "lucide-react";
import { useMusic } from "@/hooks/useMusic";
import { deliver, type NoteKind } from "./deliver";
import { Box, Finale, Invite, Memories, Plan, Somewhere, Table, Wishes, type SceneProps } from "./Scenes";
import { SCENES, useLT, type Scene } from "./state";

const NAMES: Record<Scene, string> = {
  invite: "Lời mời", memories: "Vài điều về em", table: "Bàn cho hai người", box: "Hộp bất ngờ",
  wishes: "Điều làm em cười", somewhere: "Một nơi có em", plan: "Kế hoạch nhỏ", finale: "Một điều cuối",
};

export default function LittleThings() {
  const { s, ready, patch, toggle } = useLT();
  const reduce = useReducedMotion();
  const music = useMusic();
  const [editing, setEditing] = useState(false);
  const sRef = useRef(s);
  sRef.current = s;
  const inflight = useRef(new Set<NoteKind>());

  // Nền sáng cho cả vùng cuộn quá đà (trang chính dùng nền tối).
  useEffect(() => {
    const prev = document.documentElement.style.background;
    document.documentElement.style.background = "#FBF5EA";
    return () => { document.documentElement.style.background = prev; };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [s.scene]);

  const go = useCallback((scene: Scene) => patch({ scene }), [patch]);
  const idx = SCENES.indexOf(s.scene);
  const next = useCallback(() => {
    if (editing) { setEditing(false); patch({ scene: "plan" }); return; }
    patch({ scene: SCENES[Math.min(SCENES.length - 1, SCENES.indexOf(sRef.current.scene) + 1)] });
  }, [editing, patch]);
  const onEdit = useCallback((scene: Scene) => { setEditing(scene !== "plan"); patch({ scene }); }, [patch]);

  /** Gửi âm thầm cho anh, mỗi kênh tối đa một lần cho mỗi loại tin; lỗi thì thử lại, không báo gì cho em. */
  const send = useCallback(async (kind: NoteKind) => {
    if (inflight.current.has(kind)) return;
    inflight.current.add(kind);
    try {
      for (const wait of [0, 8000, 30000, 90000]) {
        if (wait) await new Promise((r) => setTimeout(r, wait));
        const res = await deliver(sRef.current, kind);
        if (res.sent.length) patch((x) => ({ sentTo: Array.from(new Set([...x.sentTo, ...res.sent])) }));
        if (res.complete) break;
      }
    } catch {
      /* im lặng */
    } finally {
      inflight.current.delete(kind);
    }
  }, [patch]);

  useEffect(() => {
    if (ready && s.scene === "plan" && !s.planAt) patch({ planAt: new Date().toISOString() });
  }, [ready, s.scene, s.planAt, patch]);
  useEffect(() => {
    if (ready && s.planAt) void send("plan");
  }, [ready, s.planAt, send]);
  useEffect(() => {
    if (ready && s.confirmedAt) void send("confirm");
  }, [ready, s.confirmedAt, send]);

  const onConfirm = useCallback(() => patch({ confirmed: true, confirmedAt: new Date().toISOString() }), [patch]);
  const onReplay = useCallback(() => { setEditing(false); patch({ scene: "invite", opened: false }); }, [patch]);

  const props: SceneProps = { s, patch, toggle, go, editing, next };
  const view = {
    invite: <Invite {...props} />,
    memories: <Memories {...props} />,
    table: <Table {...props} />,
    box: <Box {...props} />,
    wishes: <Wishes {...props} />,
    somewhere: <Somewhere {...props} />,
    plan: <Plan {...props} onEdit={onEdit} />,
    finale: <Finale {...props} onConfirm={onConfirm} onEdit={onEdit} onReplay={onReplay} />,
  }[s.scene];

  return (
    <div className="lt-root lt-grain min-h-dvh font-sans">
      <header className="sticky top-0 z-50 border-b border-lt-beige/70 bg-lt-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5">
          <button
            type="button"
            aria-label="Quay lại"
            disabled={idx === 0}
            onClick={() => { setEditing(false); go(SCENES[Math.max(0, idx - 1)]); }}
            className="grid h-10 w-10 place-items-center rounded-full text-lt-coffee transition hover:bg-lt-beige/60 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <div className="min-w-0 flex-1" role="progressbar" aria-valuemin={1} aria-valuemax={SCENES.length} aria-valuenow={idx + 1} aria-label={`Cảnh ${idx + 1}/${SCENES.length}: ${NAMES[s.scene]}`}>
            <div className="flex gap-1">
              {SCENES.map((sc, i) => (
                <span key={sc} className="h-[3px] flex-1 overflow-hidden rounded-full bg-lt-beige">
                  <motion.span className="block h-full bg-lt-gold" initial={false} animate={{ width: i <= idx ? "100%" : "0%" }} transition={{ duration: reduce ? 0 : 0.5 }} />
                </span>
              ))}
            </div>
            <p className="mt-1.5 truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-lt-coffee">
              {String(idx + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")} · {NAMES[s.scene]}
            </p>
          </div>
          <button
            type="button"
            onClick={music.toggle}
            aria-pressed={music.playing}
            aria-label={music.playing ? "Tắt nhạc" : "Bật nhạc nền"}
            className="grid h-10 w-10 place-items-center rounded-full text-lt-coffee transition hover:bg-lt-beige/60"
          >
            {music.playing ? <Volume2 className="h-5 w-5" aria-hidden /> : <VolumeX className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </header>

      <main>
        {ready && (
          <AnimatePresence mode="wait">
            <motion.div
              key={s.scene}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              {view}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
