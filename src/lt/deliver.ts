import { sendNote } from "@/lib/notify";
import { summary, dateLabel } from "./ticket";
import { SCRATCH, MEMORIES } from "./config";
import type { LT } from "./state";

export type NoteKind = "plan" | "confirm";

export function buildNote(s: LT, kind: NoteKind) {
  const rows = summary(s);
  const lines = [
    kind === "confirm" ? "♡ HUÊ ĐÃ ĐỒNG Ý!" : "🤍 HUÊ VỪA CHỌN XONG KẾ HOẠCH",
    `📅 ${dateLabel(s)}`,
    ...rows.map((r) => `• ${r.label}: ${r.value.length ? r.value.join(", ") : "(để anh bất ngờ)"}`),
    `🎁 Thẻ đã cào: ${s.revealed.length}/${SCRATCH.length} · Ảnh đã lật: ${s.viewed.length}/${MEMORIES.length}`,
  ];
  const fields: Record<string, string> = { "Ngày": dateLabel(s) };
  rows.forEach((r) => (fields[r.label] = r.value.join(", ") || "(để anh bất ngờ)"));
  fields["Trạng thái"] = kind === "confirm" ? "Em đã đồng ý" : "Em vừa chọn xong";
  return { text: lines.join("\n"), fields };
}

export function deliver(s: LT, kind: NoteKind) {
  const { text, fields } = buildNote(s, kind);
  return sendNote(kind, text, fields, new Set(s.sentTo));
}
