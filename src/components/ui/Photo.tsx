"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { photo } from "@/plan/options";

/** Ảnh thật nếu có; nếu thiếu file vẫn hiện khung dịu, trang không bao giờ trông dở dang. */
export default function Photo({ name, position = "50% 50%", className = "", alt = "" }: { name: string; position?: string; className?: string; alt?: string }) {
  const [bad, setBad] = useState(!name);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-champagne to-night-700 ${className}`}>
      {!bad && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo(name)}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setBad(true)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      )}
      {bad && <Heart className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-caramel/40" strokeWidth={1} aria-hidden />}
    </div>
  );
}
