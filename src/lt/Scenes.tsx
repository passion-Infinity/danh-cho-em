"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Eye, Heart, Pencil, RotateCcw, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatLong, todayInTimezone } from "@/lib/date";
import { DEFAULT_DATE, DEFAULT_TIME, DRINKS, FOODS, GIFTS, MAX_DATE, MEMORIES, MOODS, PLACES, SCRATCH } from "./config";
import { composeStory } from "./ending";
import { chosenDate, type LT, type Scene } from "./state";
import { dateLabel, makeTicket, summary } from "./ticket";
import { Btn, Chip, Eyebrow, OtherField, Photo, Polaroid, ScratchCard, Script, Title } from "./ui";

export type SceneProps = {
  s: LT;
  patch: (p: Partial<LT> | ((x: LT) => Partial<LT>)) => void;
  toggle: (key: "food" | "drink" | "gift" | "mood" | "places", id: string) => void;
  go: (scene: Scene) => void;
  /** Đang sửa từ màn kế hoạch: nút tiếp tục sẽ quay về kế hoạch. */
  editing: boolean;
  next: () => void;
};

const fade = (reduce: boolean | null, i = 0) =>
  reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] as const } };

function Wrap({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <div className={`mx-auto w-full px-5 pb-24 pt-6 ${wide ? "max-w-5xl" : "max-w-xl"}`}>{children}</div>;
}

function Head({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  const r = useReducedMotion();
  return (
    <motion.header {...fade(r)} className="mb-6 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title className="mt-3">{title}</Title>
      {sub && <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-lt-muted">{sub}</p>}
    </motion.header>
  );
}

function Foot({ onClick, label, note, editing }: { onClick: () => void; label: string; note?: string; editing: boolean }) {
  return (
    <div className="mt-10 flex flex-col items-center gap-3 text-center">
      {note && <p className="text-[13px] text-lt-muted">{note}</p>}
      <Btn onClick={onClick}>
        {editing ? "Xong, về kế hoạch" : label} <ArrowRight className="h-4 w-4" aria-hidden />
      </Btn>
    </div>
  );
}

/* ------------------------------ 01 Lời mời ------------------------------ */
export function Invite({ s, patch, go }: SceneProps) {
  const r = useReducedMotion();
  const open = s.opened;
  return (
    <Wrap>
      <motion.div {...fade(r)} className="text-center">
        <Eyebrow>The little things, just for you</Eyebrow>
        <h1 className="mt-4 font-serif text-[2.1rem] font-medium leading-tight text-lt-brown sm:text-5xl">
          Một lời mời nhỏ,
          <br />
          <Script className="text-[2.4rem] sm:text-6xl">dành riêng cho em</Script>
        </h1>
        <p className="mx-auto mt-3 max-w-xs text-[14px] italic text-lt-muted">A little story, a little surprise, and a day just for us.</p>
      </motion.div>

      <div className="relative mx-auto mt-9 w-full max-w-sm">
        {!open ? (
          <motion.button
            type="button"
            aria-label="Chạm để mở thư"
            onClick={() => patch({ opened: true })}
            {...(r ? {} : { initial: { opacity: 0, scale: 0.94 }, animate: { opacity: 1, scale: 1 }, whileTap: { scale: 0.98 } })}
            className="relative block aspect-[4/3] w-full"
          >
            <span className="absolute inset-0 rounded-md bg-gradient-to-b from-[#e9d6bd] to-[#dcc4a4] shadow-[0_26px_44px_-24px_rgba(74,47,37,0.6)]" />
            <span
              className="absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#f1e2cc] to-[#e3cdb0]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
            <span className="absolute inset-x-0 bottom-0 h-[55%] bg-[#e6d1b4]" style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }} />
            <span className="absolute left-1/2 top-[52%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-br from-[#9a3a4b] to-[#6a2432] font-serif text-lg text-[#f3d9b2] shadow-[0_8px_16px_-6px_rgba(74,20,30,0.8)]">
              D<span className="mx-0.5 text-xs">♡</span>H
            </span>
            <span className="absolute -bottom-9 inset-x-0 text-sm font-semibold text-lt-coffee">Chạm để mở thư</span>
          </motion.button>
        ) : (
          <motion.div
            {...(r ? {} : { initial: { opacity: 0, y: 40, rotate: -2 }, animate: { opacity: 1, y: 0, rotate: 0 }, transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } })}
            className="lt-paper relative rounded-md px-7 py-9 text-center"
          >
            <Photo name="bouquet" position="50% 25%" className="mx-auto mb-6 h-32 w-32 rotate-[-3deg] rounded-[4px] border-[6px] border-lt-paper shadow-md" alt="" />
            <p className="font-serif text-[1.2rem] leading-relaxed text-lt-brown">
              Anh có một lời mời nhỏ dành riêng cho em…
            </p>
            <p className="mt-3 font-serif text-[1.2rem] leading-relaxed text-lt-brown">Em có muốn khám phá lời mời này không?</p>
            <p className="mt-5 font-script text-2xl text-lt-wine">— {siteConfig.names.him}</p>
          </motion.div>
        )}
      </div>

      {open && (
        <div className="mt-10 flex justify-center">
          <Btn onClick={() => go("memories")} className="px-8">
            Mở thư thôi <Heart className="h-4 w-4" aria-hidden />
          </Btn>
        </div>
      )}
    </Wrap>
  );
}

/* ------------------------------ 02 Vài điều về em ------------------------------ */
export function Memories({ s, patch, next, editing }: SceneProps) {
  const r = useReducedMotion();
  const tilts = [-1.5, 1.2, -1, 1.5];
  return (
    <Wrap wide>
      <Head eyebrow="02 · Vài điều về em" title={<>Vài điều nhỏ <Script className="text-[2.2rem]">về em</Script></>} sub="Chạm vào từng tấm ảnh để lật xem anh viết gì phía sau." />
      <div className="mx-auto grid max-w-[19rem] gap-6 sm:max-w-2xl sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
        {MEMORIES.map((m, i) => (
          <motion.div key={m.id} {...fade(r, i)}>
            <Polaroid
              photoName={m.photo}
              position={m.position}
              kicker={m.kicker}
              caption={m.caption}
              back={m.back}
              tilt={tilts[i]}
              flipped={s.viewed.includes(m.id)}
              onFlip={() =>
                patch((x) => ({ viewed: x.viewed.includes(m.id) ? x.viewed.filter((v) => v !== m.id) : [...x.viewed, m.id] }))
              }
            />
          </motion.div>
        ))}
      </div>
      <Foot editing={editing} onClick={next} label="Tiếp tục" note={`Đã lật ${s.viewed.length}/${MEMORIES.length} tấm ảnh`} />
    </Wrap>
  );
}

/* ------------------------------ 03 Bàn cho hai người ------------------------------ */
export function Table({ s, patch, toggle, next, editing }: SceneProps) {
  const r = useReducedMotion();
  return (
    <Wrap>
      <motion.div {...fade(r)} className="mx-auto mb-6 w-44 rotate-[2deg]">
        <div className="lt-paper rounded-[5px] p-2 pb-6">
          <Photo name="dinner" position="50% 45%" className="aspect-[4/5] rounded-[3px]" />
        </div>
      </motion.div>
      <Head eyebrow="03 · Một bàn cho hai người" title="Hôm đó mình ăn gì nhỉ?" sub="Chọn bao nhiêu món cũng được, anh sẽ lo phần còn lại." />
      <h3 className="mb-3 font-serif text-xl text-lt-brown">Món em muốn ăn</h3>
      <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
        {FOODS.map((o) => (
          <Chip key={o.id} opt={o} on={s.food.includes(o.id)} onClick={() => toggle("food", o.id)} />
        ))}
      </div>
      {s.food.includes("other") && <div className="mt-3"><OtherField value={s.foodOther} onChange={(v) => patch({ foodOther: v })} placeholder="Em muốn ăn món gì khác?" /></div>}

      <h3 className="mb-3 mt-9 font-serif text-xl text-lt-brown">Thứ em muốn uống</h3>
      <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
        {DRINKS.map((o) => (
          <Chip key={o.id} opt={o} on={s.drink.includes(o.id)} onClick={() => toggle("drink", o.id)} />
        ))}
      </div>
      {s.drink.includes("other") && <div className="mt-3"><OtherField value={s.drinkOther} onChange={(v) => patch({ drinkOther: v })} placeholder="Em muốn uống gì khác?" /></div>}

      <Foot editing={editing} onClick={next} label="Tiếp tục" note="Chưa chọn cũng không sao, em quay lại sau được." />
    </Wrap>
  );
}

/* ------------------------------ 04 Hộp bất ngờ ------------------------------ */
export function Box({ s, patch, next, editing }: SceneProps) {
  const r = useReducedMotion();
  const open = s.boxOpen;
  return (
    <Wrap>
      <Head eyebrow="04 · Một hộp nhỏ bất ngờ" title="Có gì trong hộp nhỉ?" sub={open ? "Cào từng thẻ nhẹ nhàng thôi, kẻo mất hết bất ngờ." : "Chạm vào chiếc hộp để mở."} />
      <div className="relative mx-auto mb-8 h-44 w-44">
        <motion.button
          type="button"
          aria-label={open ? "Hộp quà đã mở" : "Mở hộp quà"}
          disabled={open}
          onClick={() => patch({ boxOpen: true })}
          whileTap={r ? undefined : { scale: 0.96 }}
          className="relative block h-full w-full"
        >
          <span className="absolute bottom-0 left-4 right-4 h-24 rounded-b-md bg-gradient-to-b from-[#c99a8d] to-[#b5857a] shadow-[0_22px_30px_-18px_rgba(74,47,37,0.7)]" />
          <span className="absolute bottom-0 left-1/2 h-24 w-5 -translate-x-1/2 bg-lt-gold/90" />
          <motion.span
            animate={open ? { y: -34, rotate: -9, x: -14 } : { y: 0, rotate: 0, x: 0 }}
            transition={r ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 12 }}
            className="absolute left-1.5 right-1.5 top-[3.4rem] block h-10 rounded-md bg-gradient-to-b from-[#d6aa9d] to-[#c18f83]"
          >
            <span className="absolute left-1/2 top-0 h-full w-5 -translate-x-1/2 bg-lt-gold/90" />
            <span className="absolute -top-5 left-1/2 h-6 w-12 -translate-x-[110%] rounded-full border-4 border-lt-gold" />
            <span className="absolute -top-5 left-1/2 h-6 w-12 translate-x-[10%] rounded-full border-4 border-lt-gold" />
          </motion.span>
          {open && (
            <motion.span initial={r ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} className="absolute left-1/2 top-2 -translate-x-1/2 text-lt-gold">
              <Sparkles className="h-7 w-7" aria-hidden />
            </motion.span>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={r ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {SCRATCH.map((c) => (
              <ScratchCard
                key={c.id}
                kicker={c.kicker}
                text={c.text}
                revealed={s.revealed.includes(c.id)}
                onReveal={() => patch((x) => (x.revealed.includes(c.id) ? {} : { revealed: [...x.revealed, c.id] }))}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <Foot editing={editing} onClick={next} label="Tiếp tục" note={open ? `Đã mở ${s.revealed.length}/${SCRATCH.length} thẻ` : undefined} />
    </Wrap>
  );
}

/* ------------------------------ 05 Điều làm em mỉm cười ------------------------------ */
export function Wishes({ s, patch, toggle, next, editing }: SceneProps) {
  return (
    <Wrap>
      <Head eyebrow="05 · Điều làm em mỉm cười" title="Điều gì làm em vui nhất?" sub="Anh hỏi để biết đường chuẩn bị cho đúng ý em thôi." />
      <h3 className="mb-3 font-serif text-xl text-lt-brown">Một món quà nhỏ</h3>
      <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
        {GIFTS.map((o) => (
          <Chip key={o.id} opt={o} on={s.gift.includes(o.id)} onClick={() => toggle("gift", o.id)} />
        ))}
      </div>
      {s.gift.includes("other") && <div className="mt-3"><OtherField value={s.giftOther} onChange={(v) => patch({ giftOther: v })} placeholder="Em thích điều gì khác?" /></div>}

      <h3 className="mb-3 mt-9 font-serif text-xl text-lt-brown">Không khí của buổi hẹn</h3>
      <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
        {MOODS.map((o) => (
          <Chip key={o.id} opt={o} on={s.mood.includes(o.id)} onClick={() => toggle("mood", o.id)} />
        ))}
      </div>
      <div className="mt-3">
        <OtherField value={s.moodOther} onChange={(v) => patch({ moodOther: v })} placeholder="Hoặc em tự viết một điều thật nhỏ (không bắt buộc)" />
      </div>
      <Foot editing={editing} onClick={next} label="Tiếp tục" />
    </Wrap>
  );
}

/* ------------------------------ 06 Một nơi có em ------------------------------ */
export function Somewhere({ s, patch, toggle, next, editing }: SceneProps) {
  const today = useMemo(() => todayInTimezone(siteConfig.timezone), []);
  const cards: { id: "default" | "custom" | "later"; title: string; sub: string }[] = [
    { id: "default", title: formatLong(DEFAULT_DATE), sub: `Ngày anh dành sẵn, lúc ${DEFAULT_TIME}` },
    { id: "custom", title: "Em chọn ngày khác", sub: "Ngày nào em rảnh, anh cũng rảnh" },
    { id: "later", title: "Để em quyết định sau", sub: "Không vội, cứ từ từ" },
  ];
  return (
    <Wrap>
      <Head eyebrow="06 · Một nơi có em" title="Mình sẽ đi đâu nhỉ?" sub="Chọn những nơi em thấy thích, anh sẽ xếp lại cho vừa một ngày." />
      <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
        {PLACES.map((o) => (
          <Chip key={o.id} opt={o} on={s.places.includes(o.id)} onClick={() => toggle("places", o.id)} />
        ))}
      </div>
      {s.places.includes("wishlist") && <div className="mt-3"><OtherField value={s.placesOther} onChange={(v) => patch({ placesOther: v })} placeholder="Điều em muốn thử cùng anh…" /></div>}

      <h3 className="mb-3 mt-10 font-serif text-xl text-lt-brown">Còn ngày thì sao?</h3>
      <div role="radiogroup" aria-label="Chọn ngày" className="space-y-2.5">
        {cards.map((c) => {
          const on = s.dateChoice === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => patch({ dateChoice: c.id })}
              className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${on ? "border-lt-gold bg-lt-brown text-lt-cream" : "border-lt-beige bg-lt-paper text-lt-brown hover:border-lt-gold/70"}`}
            >
              <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${on ? "border-lt-gold bg-lt-gold" : "border-lt-coffee/50"}`} />
              <span>
                <span className="block font-serif text-lg leading-tight">{c.title}</span>
                <span className={`block text-[13px] ${on ? "text-lt-beige" : "text-lt-muted"}`}>{c.sub}</span>
              </span>
            </button>
          );
        })}
      </div>
      {s.dateChoice === "custom" && (
        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
          <label className="mb-1.5 block text-[13px] font-semibold text-lt-coffee" htmlFor="lt-date">Ngày em chọn</label>
          <input
            id="lt-date"
            type="date"
            min={today}
            max={MAX_DATE}
            value={s.customDate}
            onChange={(e) => patch({ customDate: e.target.value })}
            className="w-full rounded-2xl border border-lt-gold/50 bg-lt-paper px-4 py-3.5 text-[16px] text-lt-brown focus:border-lt-gold focus:outline-none focus:ring-4 focus:ring-lt-gold/20"
          />
          {!s.customDate && <p className="mt-1.5 text-[13px] text-lt-muted">Chưa chọn ngày thì anh tạm giữ ngày mặc định nhé.</p>}
        </motion.div>
      )}
      <Foot editing={editing} onClick={next} label="Xem kế hoạch của mình" />
    </Wrap>
  );
}

/* ------------------------------ 07 Kế hoạch ------------------------------ */
export function Plan({ s, go, next, onEdit }: SceneProps & { onEdit: (scene: Scene) => void }) {
  const rows = summary(s);
  const r = useReducedMotion();
  const empty = rows.every((x) => x.value.length === 0);
  return (
    <Wrap>
      <Head eyebrow="07 · Kế hoạch nhỏ của mình" title="Tấm vé hẹn của riêng em" sub="Đây là những gì em đã chọn. Chỗ nào chưa ưng, chạm “Sửa” là đổi được ngay." />
      <motion.div {...fade(r)} className="lt-paper relative rounded-md px-6 pb-8 pt-7">
        <span className="pointer-events-none absolute -left-3 top-[5.6rem] h-6 w-6 rounded-full bg-lt-cream" />
        <span className="pointer-events-none absolute -right-3 top-[5.6rem] h-6 w-6 rounded-full bg-lt-cream" />
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-lt-coffee">The little things</p>
          <p className="mt-1 font-serif text-2xl text-lt-brown">{siteConfig.names.him} <Script className="text-2xl">&</Script> {siteConfig.names.her}</p>
        </div>
        <div className="my-5 border-t-2 border-dashed border-lt-gold/60" />
        <Row label="Ngày" value={dateLabel(s)} onEdit={() => onEdit("somewhere")} />
        {rows.map((row) => (
          <Row key={row.key} label={row.label} value={row.value.length ? row.value.join(" · ") : "Chưa chọn, anh sẽ bất ngờ"} muted={!row.value.length} onEdit={() => onEdit(row.scene)} />
        ))}
        <div className="mt-6 flex justify-center gap-2 text-lt-gold">
          <Heart className="h-4 w-4" aria-hidden /> 
        </div>
      </motion.div>
      {empty && <p className="mt-4 text-center text-[13px] text-lt-muted">Em chưa chọn gì cũng không sao, anh vẫn có sẵn một ngày dành cho em.</p>}
      <div className="mt-8 flex flex-col items-center gap-2">
        <Btn onClick={next}>Còn một điều nữa <ArrowRight className="h-4 w-4" aria-hidden /></Btn>
        <Btn variant="ghost" onClick={() => go("invite")}>Xem lại từ đầu</Btn>
      </div>
    </Wrap>
  );
}

function Row({ label, value, onEdit, muted }: { label: string; value: string; onEdit: () => void; muted?: boolean }) {
  return (
    <div className="flex items-start gap-3 border-b border-lt-beige py-3.5 last:border-0">
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lt-coffee">{label}</p>
        <p className={`mt-1 font-serif text-[1.08rem] leading-snug ${muted ? "italic text-lt-muted" : "text-lt-brown"}`}>{value}</p>
      </div>
      <button type="button" onClick={onEdit} aria-label={`Sửa: ${label}`} className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-lt-gold/50 px-3 py-1.5 text-xs font-semibold text-lt-coffee hover:bg-lt-beige/60">
        <Pencil className="h-3 w-3" aria-hidden /> Sửa
      </button>
    </div>
  );
}

/* ------------------------------ 08 Một điều cuối ------------------------------ */
const LETTER = [
  "Có lẽ điều anh mong chờ nhất…",
  "không phải là bữa ăn, cũng không phải món quà.",
  "Mà là được thấy em cười, ngay trước mặt anh, trong một ngày chỉ có hai đứa.",
  "Em có muốn cùng anh viết tiếp một ngày thật xinh không?",
];

export function Finale({ s, patch, go, onConfirm, onEdit, onReplay }: SceneProps & { onConfirm: () => void; onEdit: (scene: Scene) => void; onReplay: () => void }) {
  const r = useReducedMotion();
  const [shown, setShown] = useState(r ? LETTER.length : 0);
  const [view, setView] = useState(false);
  const [ticket, setTicket] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const story = useMemo(() => composeStory(s), [s]);

  useEffect(() => {
    if (r || s.confirmed) {
      setShown(LETTER.length);
      return;
    }
    setShown(0);
    const t = LETTER.map((_, i) => window.setTimeout(() => setShown(i + 1), 700 + i * 1700));
    return () => t.forEach(clearTimeout);
  }, [r, s.confirmed]);

  useEffect(() => () => { if (ticket) URL.revokeObjectURL(ticket); }, [ticket]);

  const save = async () => {
    setBusy(true);
    const d = chosenDate(s);
    const msg = d ? `Hẹn em ngày ${formatLong(d)}. Chỉ cần em đến là đủ.` : "Khi nào em sẵn sàng, anh cũng ở đây. Chỉ cần em đến là đủ.";
    const blob = await makeTicket(s, msg);
    setBusy(false);
    if (!blob) return;
    const file = new File([blob], "ve-hen-cua-minh.png", { type: "image/png" });
    setTicket(URL.createObjectURL(blob));
    try {
      const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
      if (nav.canShare?.({ files: [file] })) {
        await nav.share({ files: [file], title: "Vé hẹn của mình" });
        return;
      }
    } catch {
      /* người dùng đóng bảng chia sẻ: vẫn còn ảnh bên dưới */
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ve-hen-cua-minh.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const rows = summary(s);

  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 -z-0 h-[30rem] overflow-hidden" aria-hidden>
        <Photo name="backdrop" position="50% 30%" className="h-full w-full opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <Wrap>
        <div className="relative">
          <Head eyebrow="08 · Một điều cuối cùng" title={<>Còn một điều <Script className="text-[2.3rem]">anh muốn nói</Script></>} />
          <div className="lt-paper mx-auto max-w-md rounded-md px-7 py-9 text-center" aria-live="polite">
            {LETTER.map((l, i) => (
              <motion.p
                key={i}
                initial={false}
                animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 10 }}
                transition={{ duration: r ? 0 : 0.9 }}
                className={`font-serif leading-relaxed text-lt-brown ${i === LETTER.length - 1 ? "mt-5 text-[1.3rem] italic" : "mt-3 text-[1.1rem]"} first:mt-0`}
              >
                {l}
              </motion.p>
            ))}
          </div>

          {!s.confirmed ? (
            <motion.div initial={false} animate={{ opacity: shown >= LETTER.length ? 1 : 0, y: shown >= LETTER.length ? 0 : 10 }} className="mt-8 flex flex-col items-center gap-2" style={{ pointerEvents: shown >= LETTER.length ? "auto" : "none" }}>
              <Btn onClick={onConfirm} className="px-9">Em đồng ý <Heart className="h-4 w-4" aria-hidden /></Btn>
              <Btn variant="ghost" onClick={() => go("somewhere")}>Mình chọn ngày khác nhé.</Btn>
            </motion.div>
          ) : (
            <Confirmed
              story={story}
              s={s}
              rows={rows}
              view={view}
              setView={setView}
              onEdit={() => onEdit("plan")}
              onReplay={onReplay}
              save={save}
              busy={busy}
              ticket={ticket}
              patch={patch}
            />
          )}
        </div>
      </Wrap>
    </div>
  );
}

function Confirmed({
  story, s, rows, view, setView, onEdit, onReplay, save, busy, ticket,
}: {
  story: ReturnType<typeof composeStory>; s: LT; rows: ReturnType<typeof summary>; view: boolean; setView: (v: boolean) => void;
  onEdit: () => void; onReplay: () => void; save: () => void; busy: boolean; ticket: string | null; patch: SceneProps["patch"];
}) {
  const r = useReducedMotion();
  const petals = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ x: (i * 37) % 100, d: 6 + (i % 5), delay: (i % 7) * 0.5 })), []);
  return (
    <div className="mt-10">
      {!r && (
        <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
          {petals.map((p, i) => (
            <motion.span
              key={i}
              initial={{ y: "-10vh", opacity: 0 }}
              animate={{ y: "110vh", opacity: [0, 0.9, 0.9, 0], rotate: 240 }}
              transition={{ duration: p.d, delay: p.delay, ease: "linear" }}
              className="absolute block h-3 w-2 rounded-full bg-lt-blush"
              style={{ left: `${p.x}%` }}
            />
          ))}
        </div>
      )}
      <motion.div {...fade(r)} className="text-center">
        <Script className="text-4xl">Anh nhận lời rồi nhé</Script>
        <p className="mt-2 text-[15px] text-lt-muted">Cảm ơn em đã cho anh một ngày để chuẩn bị.</p>
      </motion.div>

      <motion.section {...fade(r, 1)} aria-label="Câu chuyện của ngày hôm đó" className="lt-paper mx-auto mt-8 max-w-md rounded-md px-7 py-8">
        <p className="font-serif text-[1.15rem] italic leading-relaxed text-lt-brown">{story.opening}</p>
        <div className="mt-4 space-y-4">
          {story.modules.map((m) => (
            <div key={m.id}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lt-coffee">{m.title}</p>
              <p className="mt-1 font-serif text-[1.05rem] leading-relaxed text-lt-brown">{m.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 font-script text-2xl text-lt-wine">{story.closing}</p>
      </motion.section>

      <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-2.5">
        <Btn variant="soft" onClick={() => setView(!view)}><Eye className="h-4 w-4" aria-hidden /> Xem lựa chọn</Btn>
        <Btn variant="soft" onClick={onEdit}><Pencil className="h-4 w-4" aria-hidden /> Sửa lựa chọn</Btn>
        <Btn variant="soft" onClick={onReplay}><RotateCcw className="h-4 w-4" aria-hidden /> Xem lại câu chuyện</Btn>
        <Btn onClick={save} disabled={busy}><Download className="h-4 w-4" aria-hidden /> {busy ? "Đang vẽ vé…" : "Lưu vé hẹn"}</Btn>
      </div>

      {view && (
        <div className="lt-paper mx-auto mt-4 max-w-md rounded-md px-5 py-4 text-left">
          <p className="py-2 font-serif text-[1.05rem] text-lt-brown"><b className="mr-2 text-[10px] uppercase tracking-[0.22em] text-lt-coffee">Ngày</b>{dateLabel(s)}</p>
          {rows.map((x) => (
            <p key={x.key} className="border-t border-lt-beige py-2 font-serif text-[1.05rem] text-lt-brown">
              <b className="mr-2 text-[10px] uppercase tracking-[0.22em] text-lt-coffee">{x.label}</b>
              {x.value.length ? x.value.join(" · ") : "Anh sẽ bất ngờ"}
            </p>
          ))}
        </div>
      )}
      {ticket && (
        <div className="mx-auto mt-6 max-w-xs text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ticket} alt="Vé hẹn của mình" className="w-full rounded-md shadow-lg" />
          <p className="mt-2 text-[12px] text-lt-muted">Nếu máy chưa tự lưu, em giữ lên ảnh rồi chọn “Lưu ảnh” nhé.</p>
        </div>
      )}
    </div>
  );
}

