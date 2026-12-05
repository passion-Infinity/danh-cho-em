/** Deterministic pseudo-barcode bars (decorative). */
export function barcodeBars(seed: string, count = 46): number[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return Array.from({ length: count }, () => {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return 1 + ((h >>> 0) % 4);
  });
}
