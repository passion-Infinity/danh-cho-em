import { siteConfig } from "@/config/site";
import { formatLong } from "./date";
import type { Journey } from "./journey";

const when = (iso?: string) =>
  iso ? new Date(iso).toLocaleString("vi-VN", { timeZone: siteConfig.timezone, hour12: false }) : "-";

/** One readable line per question: chips she tapped plus whatever she typed. */
function answerLines(j: Journey): { q: string; a: string }[] {
  return siteConfig.game.map((q, i) => {
    const a = j.game[i];
    const picks = a.pick.map((id) => q.options.find((o) => o.id === id)?.label ?? id);
    return { q: q.question, a: [...picks, a.text.trim()].filter(Boolean).join(" + ") || "(bỏ trống)" };
  });
}

export type Kind = "survey" | "accept" | "plan" | "confirm";

function buildText(j: Journey, kind: Kind): string {
  if (kind === "accept") {
    return [
      "❤️ HUÊ ĐÃ CHỐT KÈO!",
      `🕒 ${when(j.acceptedAt)}`,
      `📅 ${j.date ? formatLong(j.date) : "-"} · ${siteConfig.startTime}`,
    ].join("\n");
  }
  const lines = answerLines(j);
  return [
    "💌 HUÊ VỪA TRẢ LỜI BA CÂU ANH HỎI",
    `🕒 ${when(j.surveyAt)}`,
    "",
    ...lines.map((l, i) => `${i + 1}. ${siteConfig.game[i].emoji} ${l.a}`),
    "",
    `👆 Bản năng: mở phong thư bằng "${j.blow ?? "-"}", bấm nút "Để sau" ${j.dodges} lần`,
  ].join("\n");
}

/** Channels that are actually configured. */
export function configuredChannels(): ("telegram" | "webhook" | "mail")[] {
  const n = siteConfig.notify;
  if (!n.enabled) return [];
  const out: ("telegram" | "webhook" | "mail")[] = [];
  if (n.telegram.botToken && n.telegram.chatId) out.push("telegram");
  if (n.webhookUrl) out.push("webhook");
  if (n.endpointId || n.email) out.push("mail");
  return out;
}

/**
 * Silently delivers her answers. Each channel is tried at most once per call and `skip`
 * lists channels that already succeeded earlier, so a retry never repeats a message.
 * Never throws, never touches the UI.
 */
export async function sendSecretSurvey(
  j: Journey,
  kind: Kind = "survey",
  skip: ReadonlySet<string> = new Set(),
): Promise<{ sent: string[]; complete: boolean }> {
  const n = siteConfig.notify;
  const text = buildText(j, kind);
  const todo = configuredChannels().filter((c) => !skip.has(`${kind}:${c}`));
  const sent: string[] = [];

  await Promise.all(
    todo.map(async (c) => {
      let ok = false;
      if (c === "telegram") {
        ok = await post(`https://api.telegram.org/bot${n.telegram.botToken}/sendMessage`, { chat_id: n.telegram.chatId, text });
      } else if (c === "webhook") {
        ok = await post(n.webhookUrl, {
          kind,
          text,
          time: kind === "accept" ? j.acceptedAt : j.surveyAt,
          answers: answerLines(j).map((l, i) => ({ id: siteConfig.game[i].id, question: l.q, answer: l.a })),
          dodges: j.dodges,
          blow: j.blow,
        });
      } else {
        const table: Record<string, string> =
          kind === "accept"
            ? { "Em đã chốt kèo": when(j.acceptedAt), "Ngày": j.date ? formatLong(j.date) : "-" }
            : {
                "Lúc em chọn": when(j.surveyAt),
                ...Object.fromEntries(answerLines(j).map((l, i) => [`${i + 1}. ${siteConfig.game[i].question}`, l.a])),
                "Bản năng · mở phong thư": j.blow ?? "-",
                "Số lần bấm Để sau": String(j.dodges),
              };
        for (const target of [n.endpointId, n.email].filter(Boolean)) {
          ok = await post(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
            _subject: kind === "accept" ? "Huê nhận kèo rồi! ❤️" : n.subject,
            _template: "table",
            _captcha: "false",
            ...table,
          });
          if (ok) break;
        }
      }
      if (ok) sent.push(`${kind}:${c}`);
    }),
  );
  return { sent, complete: sent.length === todo.length };
}

async function post(url: string, body: unknown): Promise<boolean> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
      keepalive: true,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Gửi một tin văn bản (đã soạn sẵn) tới các kênh đã cấu hình, mỗi kênh tối đa một lần cho mỗi `kind`.
 * Dùng cho trang "The Little Things"; không chứa khóa bí mật nào ngoài cấu hình site hiện có.
 */
export async function sendNote(
  kind: string,
  text: string,
  fields: Record<string, string>,
  skip: ReadonlySet<string> = new Set(),
): Promise<{ sent: string[]; complete: boolean }> {
  const n = siteConfig.notify;
  const todo = configuredChannels().filter((c) => !skip.has(`${kind}:${c}`));
  const sent: string[] = [];
  await Promise.all(
    todo.map(async (c) => {
      let ok = false;
      if (c === "telegram") ok = await post(`https://api.telegram.org/bot${n.telegram.botToken}/sendMessage`, { chat_id: n.telegram.chatId, text });
      else if (c === "webhook") ok = await post(n.webhookUrl, { kind, text, fields });
      else {
        for (const target of [n.endpointId, n.email].filter(Boolean)) {
          ok = await post(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
            _subject: kind === "confirm" ? "Huê đồng ý rồi! ♡" : "Huê vừa chọn xong kế hoạch ♡",
            _template: "table",
            _captcha: "false",
            ...fields,
          });
          if (ok) break;
        }
      }
      if (ok) sent.push(`${kind}:${c}`);
    }),
  );
  return { sent, complete: sent.length === todo.length };
}
