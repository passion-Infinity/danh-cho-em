"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_DATE, MAX_DATE } from "./config";
import { isValidISO } from "@/lib/date";

export const SCENES = ["invite", "memories", "table", "box", "wishes", "somewhere", "plan", "finale"] as const;
export type Scene = (typeof SCENES)[number];

export type DateChoice = "default" | "custom" | "later";

export type LT = {
  scene: Scene;
  opened: boolean; // đã mở thư
  viewed: string[]; // polaroid đã lật
  boxOpen: boolean;
  revealed: string[]; // thẻ cào đã mở
  food: string[];
  foodOther: string;
  drink: string[];
  drinkOther: string;
  gift: string[];
  giftOther: string;
  mood: string[];
  moodOther: string;
  places: string[];
  placesOther: string;
  dateChoice: DateChoice;
  customDate: string;
  confirmed: boolean;
  confirmedAt?: string;
  planAt?: string;
  sentTo: string[];
};

export const KEY = "little-things:v1";

export const initial: LT = {
  scene: "invite",
  opened: false,
  viewed: [],
  boxOpen: false,
  revealed: [],
  food: [],
  foodOther: "",
  drink: [],
  drinkOther: "",
  gift: [],
  giftOther: "",
  mood: [],
  moodOther: "",
  places: [],
  placesOther: "",
  dateChoice: "default",
  customDate: "",
  confirmed: false,
  sentTo: [],
};

const strs = (v: unknown, max = 20): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, max) : [];
const str = (v: unknown, max = 120) => (typeof v === "string" ? v.slice(0, max) : "");

/** Reads untrusted storage defensively so a broken value can never break the page. */
export function sanitize(raw: unknown): LT {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const scene = SCENES.includes(r.scene as Scene) ? (r.scene as Scene) : "invite";
  const dateChoice: DateChoice = r.dateChoice === "custom" || r.dateChoice === "later" ? r.dateChoice : "default";
  const customDate = isValidISO(r.customDate) && r.customDate <= MAX_DATE ? (r.customDate as string) : "";
  return {
    ...initial,
    scene,
    opened: r.opened === true || scene !== "invite",
    viewed: strs(r.viewed),
    boxOpen: r.boxOpen === true,
    revealed: strs(r.revealed),
    food: strs(r.food),
    foodOther: str(r.foodOther),
    drink: strs(r.drink),
    drinkOther: str(r.drinkOther),
    gift: strs(r.gift),
    giftOther: str(r.giftOther),
    mood: strs(r.mood),
    moodOther: str(r.moodOther),
    places: strs(r.places),
    placesOther: str(r.placesOther),
    dateChoice: dateChoice === "custom" && !customDate ? "default" : dateChoice,
    customDate,
    confirmed: r.confirmed === true,
    confirmedAt: typeof r.confirmedAt === "string" ? r.confirmedAt : undefined,
    planAt: typeof r.planAt === "string" ? r.planAt : undefined,
    sentTo: strs(r.sentTo, 12),
  };
}

export const chosenDate = (s: LT): string | null =>
  s.dateChoice === "later" ? null : s.dateChoice === "custom" && s.customDate ? s.customDate : DEFAULT_DATE;

/** Centralised, persisted state. Refresh / back / replay never wipe choices. */
export function useLT() {
  const [s, setS] = useState<LT>(initial);
  const [ready, setReady] = useState(false);
  const failed = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS(sanitize(JSON.parse(raw)));
    } catch {
      failed.current = true;
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      failed.current = true;
    }
  }, [s, ready]);

  const patch = useCallback((p: Partial<LT> | ((x: LT) => Partial<LT>)) => {
    setS((x) => ({ ...x, ...(typeof p === "function" ? p(x) : p) }));
  }, []);

  const toggle = useCallback(
    (key: "food" | "drink" | "gift" | "mood" | "places", id: string) =>
      setS((x) => ({ ...x, [key]: x[key].includes(id) ? x[key].filter((i) => i !== id) : [...x[key], id] })),
    [],
  );

  return { s, ready, patch, toggle };
}
