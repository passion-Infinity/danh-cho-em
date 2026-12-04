"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

type Chat = { id: number; name: string };

/** Host-only helper (?key=...&chatid=1): finds your Telegram chatId by reading the messages sent to your bot. */
export default function HostTools() {
  const [chats, setChats] = useState<Chat[] | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const check = async () => {
    setBusy(true);
    setErr("");
    try {
      const res = await fetch(`https://api.telegram.org/bot${siteConfig.notify.telegram.botToken}/getUpdates`);
      const data = (await res.json()) as { ok: boolean; result?: { message?: { chat: { id: number; first_name?: string; username?: string } } }[] };
      if (!data.ok) throw new Error("token");
      const seen = new Map<number, Chat>();
      for (const u of data.result ?? []) {
        const c = u.message?.chat;
        if (c) seen.set(c.id, { id: c.id, name: c.first_name || c.username || "" });
      }
      setChats([...seen.values()]);
    } catch {
      setErr("Chưa kết nối được. Kiểm tra mạng hoặc token rồi thử lại.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="relative z-10 mx-auto flex min-h-[100dvh] max-w-md flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="font-display text-2xl text-mocha">Lấy chatId Telegram</h1>
      <ol className="list-decimal space-y-1 pl-5 text-left text-[15px] text-muted">
        <li>Mở bot của anh trên Telegram, bấm Start rồi nhắn “hi”.</li>
        <li>Quay lại trang này, bấm nút bên dưới.</li>
      </ol>
      <button onClick={check} disabled={busy} className="min-h-[48px] rounded-full bg-gold-400 px-7 font-semibold text-night-900">
        {busy ? "Đang tìm…" : "Tìm chatId của anh"}
      </button>
      {err && <p className="text-sm text-gold-300">{err}</p>}
      {chats && chats.length === 0 && <p className="text-sm text-gold-300">Chưa thấy tin nhắn nào. Anh nhắn “hi” cho bot rồi bấm lại nhé.</p>}
      {chats?.map((c) => (
        <p key={c.id} className="rounded-2xl border border-gold-400/60 px-5 py-3 text-mocha">
          {c.name && <span className="block text-xs text-muted">{c.name}</span>}
          <span className="select-all font-display text-3xl text-gold-300">{c.id}</span>
        </p>
      ))}
    </main>
  );
}
