"use client";

import { useSyncExternalStore } from "react";
import { music } from "@/lib/music";

export function useMusic() {
  const playing = useSyncExternalStore(music.subscribe, () => music.playing, () => false);
  return { playing, toggle: () => music.toggle(), start: () => void music.start(), music };
}
