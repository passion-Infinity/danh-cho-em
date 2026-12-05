import { siteConfig } from "@/config/site";
import { formatLong } from "@/lib/date";
import { DRINKS, FOODS, GIFTS, MOODS, PLACES, DEFAULT_TIME, type Opt } from "./options";
import { chosenDate, deferredPlaces, type Plan } from "./state";

/** "a, b và c" */
export function joinVi(items: readonly string[]): string {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] ?? "";
  return `${a.slice(0, -1).join(", ")} và ${a[a.length - 1]}`;
}

const names = (list: Opt[], ids: string[], other: string) => {
  const out = ids.filter((i) => i !== "other" && i !== "wishlist").map((i) => list.find((o) => o.id === i)?.label ?? i);
  if (other.trim() && (ids.includes("other") || ids.includes("wishlist"))) out.push(other.trim());
  return out;
};

/** Dòng tóm tắt cho từng nhóm lựa chọn (dùng cho vé, màn kế hoạch và tin nhắn gửi anh). */
export function summary(s: Plan) {
  return [
    { key: "food", stage: "choices", sub: 0, label: "Bàn ăn", value: names(FOODS, s.food, s.foodOther) },
    { key: "drink", stage: "choices", sub: 1, label: "Thức uống", value: names(DRINKS, s.drink, s.drinkOther) },
    { key: "gift", stage: "choices", sub: 2, label: "Quà", value: names(GIFTS, s.gift, s.giftOther) },
    { key: "mood", stage: "choices", sub: 3, label: "Không khí", value: [...names(MOODS, s.mood, ""), ...(s.moodOther.trim() ? [s.moodOther.trim()] : [])] },
    { key: "places", stage: "somewhere", sub: 0, label: "Nơi mình đến", value: names(PLACES, s.places.filter((i) => !deferredPlaces(s).includes(i)), s.placesOther) },
    ...(deferredPlaces(s).length
      ? [{ key: "later", stage: "somewhere" as const, sub: 0, label: "Để dành cho ngày khác", value: names(PLACES, deferredPlaces(s), "") }]
      : []),
  ] as const;
}

export const dateLabel = (s: Plan) => {
  const d = chosenDate(s);
  return d ? `${formatLong(d)} · ${DEFAULT_TIME}` : "Ngày thì em cứ từ từ nghĩ";
};

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(t).width > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Vẽ tấm vé hẹn hò thành ảnh PNG (không cần thư viện, không gửi gì ra ngoài). */
export async function makeTicket(s: Plan, message: string): Promise<Blob | null> {
  try {
    await document.fonts?.ready;
  } catch {}
  const W = 1080;
  const rows: { label: string; value: string[] }[] = []; // vé chỉ ghi ngày, phần còn lại để đến buổi hẹn
  const probe = document.createElement("canvas").getContext("2d");
  if (!probe) return null;
  probe.font = "500 34px Georgia, serif";
  const lineH = 44;
  const rowLines = rows.map((r) => wrap(probe, joinVi(r.value), W - 260));
  const msgLines = (probe.font = "italic 36px Georgia, serif", wrap(probe, message, W - 260));
  const H = 520 + rowLines.reduce((a, l) => a + 78 + l.length * lineH, 0) + msgLines.length * 50 + 260;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#0F0C18";
  ctx.fillRect(0, 0, W, H);
  // ticket body
  const x = 60, y = 60, w = W - 120, h = H - 120;
  ctx.fillStyle = "#1D1727";
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 36);
  ctx.fill();
  ctx.strokeStyle = "#D9A55B";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x + 22, y + 22, w - 44, h - 44, 26);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#E3AE6E";
  ctx.font = "600 26px sans-serif";
  ctx.fillText("V É   C Ủ A   R I Ê N G   E M", W / 2, y + 120);
  ctx.fillStyle = "#F3E6CF";
  ctx.font = "500 76px Georgia, serif";
  ctx.fillText("Buổi hẹn của mình", W / 2, y + 220);
  ctx.fillStyle = "#F6DDA5";
  ctx.font = "italic 38px Georgia, serif";
  ctx.fillText(`${siteConfig.names.her} ♡ ${siteConfig.names.him}`, W / 2, y + 285);

  let cy = y + 370;
  ctx.strokeStyle = "#D9A55B";
  ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.moveTo(x + 60, cy - 40); ctx.lineTo(x + w - 60, cy - 40); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#E3AE6E";
  ctx.font = "600 24px sans-serif";
  ctx.fillText("NGÀY", W / 2, cy);
  ctx.fillStyle = "#F3E6CF";
  ctx.font = "500 40px Georgia, serif";
  ctx.fillText(dateLabel(s), W / 2, cy + 52);
  cy += 130;

  rows.forEach((r, i) => {
    ctx.fillStyle = "#E3AE6E";
    ctx.font = "600 24px sans-serif";
    ctx.fillText(r.label.toUpperCase(), W / 2, cy);
    ctx.fillStyle = "#F3E6CF";
    ctx.font = "500 34px Georgia, serif";
    rowLines[i].forEach((l, k) => ctx.fillText(l, W / 2, cy + 48 + k * lineH));
    cy += 78 + rowLines[i].length * lineH;
  });

  cy += 20;
  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = "#D9A55B";
  ctx.beginPath(); ctx.moveTo(x + 60, cy); ctx.lineTo(x + w - 60, cy); ctx.stroke();
  ctx.setLineDash([]);
  cy += 70;
  ctx.fillStyle = "#F3E6CF";
  ctx.font = "italic 36px Georgia, serif";
  msgLines.forEach((l, k) => ctx.fillText(l, W / 2, cy + k * 50));

  return new Promise((res) => c.toBlob((b) => res(b), "image/png"));
}

/** Tạo ảnh vé và đưa cho em: mở bảng chia sẻ nếu máy hỗ trợ, nếu không thì tải xuống. Trả về địa chỉ ảnh để xem/giữ ảnh. */
export async function saveTicketImage(s: Plan): Promise<string | null> {
  const d = chosenDate(s);
  const msg = d ? `Hẹn em ngày ${formatLong(d)}. Chỉ cần em đến là đủ.` : "Khi nào em sẵn sàng, anh cũng ở đây. Chỉ cần em đến là đủ.";
  const blob = await makeTicket(s, msg);
  if (!blob) return null;
  const url = URL.createObjectURL(blob);
  try {
    const file = new File([blob], "ve-hen-cua-minh.png", { type: "image/png" });
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (nav.canShare?.({ files: [file] })) {
      await nav.share({ files: [file], title: "Vé hẹn của mình" });
      return url;
    }
  } catch {
    return url; // em đóng bảng chia sẻ: ảnh vẫn hiện bên dưới để giữ lại
  }
  const a = document.createElement("a");
  a.href = url;
  a.download = "ve-hen-cua-minh.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  return url;
}
