import { siteConfig } from "@/config/site";
import { formatLong } from "./date";
import type { Journey } from "./journey";

const food = (id: string) => siteConfig.foods.find((f) => f.id === id)?.label ?? id;
const mood = (id: string) => siteConfig.moods.find((m) => m.id === id)?.label ?? id;
const priv = (id: string) => siteConfig.privileges.find((p) => p.id === id)?.title ?? id;

/** Emails her answers via FormSubmit. Resolves true on success, never throws. */
export async function sendAnswers(j: Journey): Promise<boolean> {
  const n = siteConfig.notify;
  if (!n.enabled || !j.date) return true;
  const order = j.boxOrder.map((i) => `${i + 1}: ${priv(j.boxPrivileges[i] ?? "?")}`).join("  ›  ");
  const body = JSON.stringify({
    _subject: n.subject,
    _template: "table",
    _captcha: "false",
    "Em đã đồng ý": j.acceptedAt ?? "-",
    "Ngày": `${formatLong(j.date)} (${j.dateChoice === "custom" ? "em chọn ngày khác" : "đúng ngày anh hẹn"})`,
    "Số lần nút Từ chối/Suy nghĩ trốn": String(j.dodges),
    "BẢN NĂNG ĐẦU · nút em với tay trước": j.firstReach === "no" ? "Từ chối" : j.firstReach === "maybe" ? "Để em suy nghĩ" : "bấm thẳng đồng ý",
    "BẢN NĂNG ĐẦU · cách thổi nến": j.blow ?? "-",
    "BẢN NĂNG ĐẦU · thứ tự mở hộp quà": order || "-",
    "Thẻ cào mở lúc": j.scratchedAt ?? "-",
    "Món em thèm": j.foods.length ? j.foods.map(food).join(", ") : "-",
    "Không khí": j.mood ? mood(j.mood) : "-",
    "Mùa đông em thích": j.winter.map((w) => siteConfig.winter.find((x) => x.id === w)?.label ?? w).join(", ") || "-",
    "Điều nhỏ làm em vui": j.joy || "-",
    "Em muốn được tặng": [j.gifts.map((g) => siteConfig.gifts.find((x) => x.id === g)?.label ?? g).join(", "), j.giftNote].filter(Boolean).join(" — ") || "-",
    "Lời nhắn": j.note || "-",
    "Bắt đầu chơi lúc": j.startedAt ?? "-",
  });
  for (const target of [n.endpointId, n.email].filter(Boolean)) {
    if (await post(target, body)) return true;
  }
  return false;
}

async function post(target: string, body: string): Promise<boolean> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body,
      signal: controller.signal,
    });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
    return data.success === undefined || data.success === true || data.success === "true";
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
