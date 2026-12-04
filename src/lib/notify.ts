import { siteConfig } from "@/config/site";
import { formatLong } from "./date";
import type { Journey } from "./journey";

export type Kind = "survey" | "accept";
export type Channel = "telegram" | "webhook" | "mail";

const when = (iso?: string) =>
  iso ? new Date(iso).toLocaleString("vi-VN", { timeZone: siteConfig.timezone, hour12: false }) : "-";

/** One readable line per question: cards she tapped plus whatever she wrote. */
function answerLines(j: Journey): { q: string; a: string }[] {
  return siteConfig.game.map((q, i) => {
    const a = j.game[i];
    const picks = a.pick.map((id) => q.options.find((o) => o.id === id)?.label ?? id);
    return { q: q.question, a: [...picks, a.text.trim()].filter(Boolean).join(" + ") || "(bỏ trống)" };
  });
}

function buildText(j: Journey, kind: Kind): string {
  if (kind === "accept") {
    return ["HUÊ ĐÃ XÁC NHẬN TẤM VÉ", `Lúc: ${when(j.acceptedAt)}`, `Hẹn: ${formatLong(siteConfig.inviteDate)} · ${siteConfig.startTime}`].join("\n");
  }
  return [
    "HUÊ VỪA CHỌN XONG BA CÂU ANH HỎI",
    `Lúc: ${when(j.surveyAt)}`,
    "",
    ...answerLines(j).map((l, i) => `${i + 1}. ${l.a}`),
    "",
    `Mở thư bằng cách: ${j.blow ?? "-"}`,
  ].join("\n");
}

/** Channels that are actually configured. */
export function configuredChannels(): Channel[] {
  const n = siteConfig.notify;
  if (!n.enabled) return [];
  const out: Channel[] = [];
  if (n.telegram.botToken && n.telegram.chatId) out.push("telegram");
  if (n.webhookUrl) out.push("webhook");
  if (n.endpointId || n.email) out.push("mail");
  return out;
}

/**
 * Silently delivers her answers. Each channel is tried at most once per call and
 * `skip` lists channels that already succeeded earlier, so a retry never sends a
 * duplicate message. Never throws, never touches the UI.
 * Resolves with the channels that worked this time and whether everything is done.
 */
export async function sendSecretSurvey(
  j: Journey,
  kind: Kind,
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
        });
      } else {
        const table: Record<string, string> =
          kind === "accept"
            ? { "Huê đã xác nhận": when(j.acceptedAt), "Hẹn": formatLong(siteConfig.inviteDate) }
            : {
                "Lúc em chọn": when(j.surveyAt),
                ...Object.fromEntries(answerLines(j).map((l, i) => [`${i + 1}. ${l.q}`, l.a])),
                "Mở thư bằng cách": j.blow ?? "-",
              };
        for (const target of [n.endpointId, n.email].filter(Boolean)) {
          ok = await post(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
            _subject: kind === "accept" ? "Huê đã xác nhận tấm vé" : n.subject,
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
