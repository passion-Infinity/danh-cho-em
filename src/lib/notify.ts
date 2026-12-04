import { siteConfig } from "@/config/site";
import { formatLong } from "./date";
import type { Journey } from "./journey";

/** Emails her answers via FormSubmit. Resolves true on success, never throws. */
export async function sendAnswers(j: Journey): Promise<boolean> {
  const n = siteConfig.notify;
  if (!n.enabled || !j.date) return true;
  const body = JSON.stringify({
    _subject: n.subject,
    _template: "table",
    _captcha: "false",
    "Em đã chốt kèo": j.acceptedAt ?? "-",
    "Ngày": formatLong(j.date),
    "Số lần em bấm nút Để sau": String(j.dodges),
    "BẢN NĂNG ĐẦU · cách mở phong thư": j.blow ?? "-",
    "Thứ tự em mở ba thẻ": j.opened.map((i) => i + 1).join(" › ") || "-",
    "Điều ước em thì thầm": j.wish || "-",
    "Bắt đầu lúc": j.startedAt ?? "-",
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
