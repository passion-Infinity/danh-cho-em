"use client";

import {
  Beef, Camera, Citrus, Coffee, CupSoda, Film, Fish, Flame, Flower2, Footprints, Gem, Gift, GlassWater, Heart,
  Leaf, MapPin, Pencil, Pizza, Plane, Salad, ShoppingBag, Soup, Sparkles, Waves, Wine,
} from "lucide-react";
import type { IconKey } from "@/plan/options";

const ICONS: Record<IconKey, typeof Fish> = {
  fish: Fish, flame: Flame, soup: Soup, pizza: Pizza, beef: Beef, salad: Salad, sparkles: Sparkles, pencil: Pencil,
  cup: CupSoda, coffee: Coffee, leaf: Leaf, citrus: Citrus, water: GlassWater,
  flower: Flower2, gem: Gem, heartbeat: Heart, gift: Gift, bag: ShoppingBag,
  cafe: Coffee, wine: Wine, film: Film, walk: Footprints, camera: Camera, waves: Waves, plane: Plane, pin: MapPin,
};

export function Icon({ k, className = "h-5 w-5" }: { k: IconKey; className?: string }) {
  const I = ICONS[k] ?? Sparkles;
  return <I className={className} strokeWidth={1.6} aria-hidden />;
}
