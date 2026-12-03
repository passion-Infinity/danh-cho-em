"use client";

import { Heart } from "lucide-react";

export default function Loader({ label, dark = false }: { label?: string; dark?: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-[100dvh] flex-col items-center justify-center gap-4 ${
        dark ? "bg-[#3E3029] text-champagne" : "text-muted"
      }`}
    >
      <Heart className="h-6 w-6 animate-pulse text-caramel" strokeWidth={1.5} aria-hidden />
      <span className="font-serif text-lg italic">{label ?? ""}</span>
      <span className="sr-only">Loading</span>
    </div>
  );
}
