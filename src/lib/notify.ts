import { siteConfig } from "@/config/site";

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
