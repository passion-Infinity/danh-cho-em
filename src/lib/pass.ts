import { siteConfig, displayName } from "@/config/site";
import { copy } from "@/config/copy";
import { formatLong, type ISODate } from "./date";

/** Deterministic pseudo-barcode bars (decorative). */
export function barcodeBars(seed: string, count = 46): number[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return Array.from({ length: count }, () => {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return 1 + ((h >>> 0) % 4);
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number): number {
  const words = text.split(" ");
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > max && line) {
      ctx.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = t;
  }
  ctx.fillText(line, x, y);
  return y + lh;
}

/** Renders the Golden Pass to a PNG and triggers a download. */
export function downloadPassPNG(date: ISODate): void {
  const W = 900;
  const H = 1500;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#1B1428");
  bg.addColorStop(1, "#0B0912");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const gold = ctx.createLinearGradient(0, 0, W, 0);
  gold.addColorStop(0, "#F6DDA5");
  gold.addColorStop(0.5, "#E3AE6E");
  gold.addColorStop(1, "#FFF1C9");
  ctx.strokeStyle = gold;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(40, 40, W - 80, H - 80, 36);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(58, 58, W - 116, H - 116, 28);
  ctx.stroke();
  // stars
  ctx.fillStyle = "rgba(246,221,165,0.7)";
  for (let i = 0; i < 40; i++) {
    const x = 90 + ((i * 197) % (W - 180));
    const y = 90 + ((i * 331) % 260);
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#E3AE6E";
  ctx.font = "600 26px Helvetica, Arial, sans-serif";
  ctx.fillText(copy.pass.admit.toUpperCase(), W / 2, 150);
  ctx.fillStyle = gold;
  ctx.font = "italic 600 88px Georgia, serif";
  ctx.fillText("Birthday", W / 2, 270);
  ctx.fillText("Golden Pass", W / 2, 360);

  ctx.fillStyle = "#F3E6CF";
  ctx.font = "500 40px Georgia, serif";
  ctx.fillText(`${displayName.her()}  ♡  ${displayName.him()}`, W / 2, 470);

  const s = siteConfig.secret;
  let y = 570;
  const rows: [string, string][] = [
    [copy.pass.when, `${formatLong(date)} · ${siteConfig.startTime}`],
    [copy.pass.where, s.place],
    [copy.pass.dress, s.dressCode],
    [copy.pass.pickup, s.pickup],
  ];
  for (const [label, val] of rows) {
    ctx.fillStyle = "#E3AE6E";
    ctx.font = "600 22px Helvetica, Arial, sans-serif";
    ctx.fillText(label.toUpperCase(), W / 2, y);
    ctx.fillStyle = "#F3E6CF";
    ctx.font = "500 34px Georgia, serif";
    y = wrap(ctx, val, W / 2, y + 48, W - 220, 44) + 34;
  }
  // perforation
  ctx.setLineDash([10, 12]);
  ctx.strokeStyle = "rgba(227,174,110,0.6)";
  ctx.beginPath();
  ctx.moveTo(90, 1100);
  ctx.lineTo(W - 90, 1100);
  ctx.stroke();
  ctx.setLineDash([]);
  // barcode
  const bars = barcodeBars(`${date}-${displayName.her()}`, 46);
  let x = 150;
  ctx.fillStyle = "#F3E6CF";
  for (let i = 0; i < bars.length; i++) {
    const w = bars[i] * 4;
    if (i % 2 === 0) ctx.fillRect(x, 1150, w, 160);
    x += w + 3;
    if (x > W - 150) break;
  }
  ctx.fillStyle = "#B5A596";
  ctx.font = "500 24px Helvetica, Arial, sans-serif";
  ctx.fillText(copy.pass.closing, W / 2, 1390);

  c.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "birthday-golden-pass.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }, "image/png");
}
