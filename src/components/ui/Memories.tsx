"use client";

import { siteConfig } from "@/config/site";

/** Optional polaroid strip. Renders nothing when no photos are configured. */
export default function Memories() {
  const items = siteConfig.memories;
  if (!items.length) return null;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <section className="mt-12 w-full" aria-label={siteConfig.memoriesTitle}>
      <p className="font-display text-xl italic text-caramel">{siteConfig.memoriesTitle}</p>
      <ul className="mt-5 flex flex-wrap justify-center gap-4">
        {items.map((m, i) => (
          <li
            key={m.src}
            className="w-36 bg-paper p-2 pb-3 shadow-soft sm:w-40"
            style={{ transform: `rotate(${i % 2 ? 2.5 : -2.5}deg)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}${m.src}`} alt={m.caption} loading="lazy" className="aspect-square w-full object-cover" />
            <p className="mt-2 font-display text-sm italic text-mocha">{m.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
