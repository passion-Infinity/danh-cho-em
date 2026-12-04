import { siteConfig, displayName } from "@/config/site";
import { copy } from "@/config/copy";
import { formatLong, type ISODate } from "./date";

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number): number {
  let line = "";
  for (const w of text.split(" ")) {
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

/** Renders the invitation ticket to a PNG (paper cream, bronze and wine) and triggers a download. */
export function downloadPassPNG(date: ISODate): void {
  const W = 900;
  const H = 1400;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const t = copy.ticket;
  const s = siteConfig.secret;

  ctx.fillStyle = "#FAF6F0";
  ctx.fillRect(0, 0, W, H);
  const paper = ctx.createLinearGradient(0, 0, 0, H);
  paper.addColorStop(0, "#FFFDF8");
  paper.addColorStop(1, "#F8F0E2");
  ctx.fillStyle = paper;
  ctx.beginPath();
  ctx.roundRect(60, 60, W - 120, H - 120, 28);
  ctx.fill();
  ctx.strokeStyle = "#C59B6D";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(84, 84, W - 168, H - 168, 18);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#9A7442";
  ctx.font = "500 24px Helvetica, Arial, sans-serif";
  ctx.fillText(t.kicker.toUpperCase().split("").join(" "), 140, 190);
  ctx.fillStyle = "#2C221E";
  ctx.font = "600 56px Georgia, serif";
  const title = t.title.replace("Huê", displayName.her()).toUpperCase();
  let y = wrap(ctx, title, 140, 270, W - 360, 70);
  ctx.fillStyle = "#C59B6D";
  ctx.fillRect(140, y - 20, 90, 3);
  y += 40;

  const rows: [string, string][] = [
    [t.when, `${formatLong(date)} · ${siteConfig.startTime}`],
    [t.where, s.place],
    [t.dress, s.dressCode],
  ];
  for (const [label, val] of rows) {
    ctx.fillStyle = "#9A7442";
    ctx.font = "500 22px Helvetica, Arial, sans-serif";
    ctx.fillText(label.toUpperCase().split("").join(" "), 140, y);
    ctx.fillStyle = "#2C221E";
    ctx.font = "500 36px Georgia, serif";
    y = wrap(ctx, val, 140, y + 50, W - 280, 48) + 30;
  }

  // perforation + stub
  const py = Math.max(y + 20, 1040);
  ctx.setLineDash([12, 12]);
  ctx.strokeStyle = "rgba(176,134,80,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110, py);
  ctx.lineTo(W - 110, py);
  ctx.stroke();
  ctx.setLineDash([]);

  // wine stamp
  ctx.save();
  ctx.translate(W / 2, py + 170);
  ctx.rotate(-0.09);
  ctx.strokeStyle = "#8B2635";
  ctx.fillStyle = "#8B2635";
  ctx.lineWidth = 5;
  ctx.strokeRect(-190, -50, 380, 100);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-182, -42, 364, 84);
  ctx.textAlign = "center";
  ctx.font = "600 46px Georgia, serif";
  ctx.fillText(t.stamped.split("").join(" "), 0, 16);
  ctx.restore();

  ctx.textAlign = "center";
  ctx.fillStyle = "#7A6A5E";
  ctx.font = "italic 500 28px Georgia, serif";
  wrap(ctx, t.done, W / 2, py + 300, W - 320, 40);

  c.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ve-hen-ho-sinh-nhat.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }, "image/png");
}
