"use client";

import { useEffect } from "react";

/** Đường dẫn cũ /little-things/ vẫn sống: mọi thứ nay nằm trong trang chính, nên chuyển thẳng về đó. */
export default function Page() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  useEffect(() => {
    window.location.replace(`${base}/`);
  }, [base]);
  return (
    <main className="grid min-h-[100dvh] place-items-center p-6 text-center text-mocha">
      <a href={`${base}/`} className="font-display text-xl italic text-gold-300 underline underline-offset-4">
        Mình vào trang chính nhé
      </a>
    </main>
  );
}
