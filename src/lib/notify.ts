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

export type Kind = "survey" | "accept";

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
    "🤫 HUÊ ĐÃ CHỌN CHO VUI (mà tưởng anh chốt hết rồi)",
    `🕒 ${when(j.surveyAt)}`,
    "",
    ...lines.map((l, i) => `${i + 1}. ${siteConfig.game[i].emoji} ${l.a}`),
    "",
    `👆 Bản năng: mở phong thư bằng "${j.blow ?? "-"}", bấm nút "Để sau" ${j.dodges} lần`,
  ].join("\n");
}

/**
 * Silently delivers her answers to every configured channel.
 * Never throws, never touches the UI. Resolves true if at least one channel took it.
 */
export async function sendSecretSurvey(j: Journey, kind: Kind = "survey"): Promise<boolean> {
  const n = siteConfig.notify;
  if (!n.enabled) return true;
  const text = buildText(j, kind);
  const jobs: Promise<boolean>[] = [];

  if (n.telegram.botToken && n.telegram.chatId) {
    jobs.push(
      post(`https://api.telegram.org/bot${n.telegram.botToken}/sendMessage`, {
        chat_id: n.telegram.chatId,
        text,
        disable_notification: false,
      }),
    );
  }
  if (n.webhookUrl) {
    jobs.push(
      post(n.webhookUrl, {
        kind,
        text,
        time: kind === "accept" ? j.acceptedAt : j.surveyAt,
        answers: answerLines(j).map((l, i) => ({ id: siteConfig.game[i].id, question: l.q, answer: l.a })),
        dodges: j.dodges,
        blow: j.blow,
      }),
    );
  }
  const mail = n.endpointId || n.email;
  if (mail) {
    const table: Record<string, string> =
      kind === "accept"
        ? { "Em đã chốt kèo": when(j.acceptedAt), "Ngày": j.date ? formatLong(j.date) : "-" }
        : {
            "Lúc em chọn": when(j.surveyAt),
            ...Object.fromEntries(answerLines(j).map((l, i) => [`${i + 1}. ${siteConfig.game[i].question}`, l.a])),
            "Bản năng · mở phong thư": j.blow ?? "-",
            "Số lần bấm Để sau": String(j.dodges),
          };
    jobs.push(
      (async () => {
        for (const target of [n.endpointId, n.email].filter(Boolean)) {
          const ok = await post(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
            _subject: kind === "accept" ? "Huê nhận kèo rồi! ❤️" : n.subject,
            _template: "table",
            _captcha: "false",
            ...table,
          });
          if (ok) return true;
        }
        return false;
      })(),
    );
  }
  if (!jobs.length) return true;
  const results = await Promise.all(jobs);
  return results.some(Boolean);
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
