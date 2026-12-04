"use client";

import { useSyncExternalStore } from "react";
import { music } from "@/lib/music";

export function useMusic() {
  const playing = useSyncExternalStore(music.subscribe, () => music.playing, () => false);
  const title = useSyncExternalStore(music.subscribe, () => music.title, () => "");
  return { playing, title, toggle: () => music.toggle(), start: () => void music.start(), music };
}
