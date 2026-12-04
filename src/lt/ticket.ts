import { siteConfig } from "@/config/site";
import { formatLong } from "@/lib/date";
import { DRINKS, FOODS, GIFTS, MOODS, PLACES, DEFAULT_TIME, type Opt } from "./config";
import { joinVi } from "./ending";
import { chosenDate, type LT } from "./state";

const names = (list: Opt[], ids: string[], other: string) => {
  const out = ids.filter((i) => i !== "other" && i !== "wishlist").map((i) => list.find((o) => o.id === i)?.label ?? i);
  if (other.trim() && (ids.includes("other") || ids.includes("wishlist"))) out.push(other.trim());
  return out;
};

/** Dòng tóm tắt cho từng nhóm lựa chọn (dùng cho vé, màn kế hoạch và tin nhắn gửi anh). */
export function summary(s: LT) {
  return [
    { key: "food", scene: "table", label: "Bàn ăn", value: names(FOODS, s.food, s.foodOther) },
    { key: "drink", scene: "table", label: "Thức uống", value: names(DRINKS, s.drink, s.drinkOther) },
    { key: "gift", scene: "wishes", label: "Quà", value: names(GIFTS, s.gift, s.giftOther) },
    { key: "mood", scene: "wishes", label: "Không khí", value: [...names(MOODS, s.mood, ""), ...(s.moodOther.trim() ? [s.moodOther.trim()] : [])] },
    { key: "places", scene: "somewhere", label: "Nơi mình đến", value: names(PLACES, s.places, s.placesOther) },
  ] as const;
}

export const dateLabel = (s: LT) => {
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
export async function makeTicket(s: LT, message: string): Promise<Blob | null> {
  try {
    await document.fonts?.ready;
  } catch {}
  const W = 1080;
  const rows = summary(s).filter((r) => r.value.length);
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
  ctx.fillStyle = "#EADBC6";
  ctx.fillRect(0, 0, W, H);
  // ticket body
  const x = 60, y = 60, w = W - 120, h = H - 120;
  ctx.fillStyle = "#FBF5EA";
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 36);
  ctx.fill();
  ctx.strokeStyle = "#C8A15F";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x + 22, y + 22, w - 44, h - 44, 26);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#A47E64";
  ctx.font = "600 26px sans-serif";
  ctx.fillText("T H E   L I T T L E   T H I N G S", W / 2, y + 120);
  ctx.fillStyle = "#4A2F25";
  ctx.font = "500 76px Georgia, serif";
  ctx.fillText("Vé hẹn của riêng mình", W / 2, y + 220);
  ctx.fillStyle = "#7B2D3B";
  ctx.font = "italic 38px Georgia, serif";
  ctx.fillText(`${siteConfig.names.him} & ${siteConfig.names.her}`, W / 2, y + 285);

  let cy = y + 370;
  ctx.strokeStyle = "#C8A15F";
  ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.moveTo(x + 60, cy - 40); ctx.lineTo(x + w - 60, cy - 40); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#A47E64";
  ctx.font = "600 24px sans-serif";
  ctx.fillText("NGÀY", W / 2, cy);
  ctx.fillStyle = "#4A2F25";
  ctx.font = "500 40px Georgia, serif";
  ctx.fillText(dateLabel(s), W / 2, cy + 52);
  cy += 130;

  rows.forEach((r, i) => {
    ctx.fillStyle = "#A47E64";
    ctx.font = "600 24px sans-serif";
    ctx.fillText(r.label.toUpperCase(), W / 2, cy);
    ctx.fillStyle = "#4A2F25";
    ctx.font = "500 34px Georgia, serif";
    rowLines[i].forEach((l, k) => ctx.fillText(l, W / 2, cy + 48 + k * lineH));
    cy += 78 + rowLines[i].length * lineH;
  });

  cy += 20;
  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = "#C8A15F";
  ctx.beginPath(); ctx.moveTo(x + 60, cy); ctx.lineTo(x + w - 60, cy); ctx.stroke();
  ctx.setLineDash([]);
  cy += 70;
  ctx.fillStyle = "#4A2F25";
  ctx.font = "italic 36px Georgia, serif";
  msgLines.forEach((l, k) => ctx.fillText(l, W / 2, cy + k * 50));

  return new Promise((res) => c.toBlob((b) => res(b), "image/png"));
}
