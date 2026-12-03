import { siteConfig } from "@/config/site";
import { formatDayMonthYear, formatWeekday, parseISO } from "./date";
import type { SavedInvitation } from "./types";

const foodOf = (id: string) => siteConfig.foods.find((f) => f.id === id);
const atmoOf = (id: string) => siteConfig.atmospheres.find((a) => a.id === id);

/** What the ticket says, shared by the on-screen card and the PNG. */
export function ticketFields(v: SavedInvitation) {
  const winner = foodOf(v.foods[0]);
  const place = atmoOf(v.atmosphere);
  const time = v.time.trim() || siteConfig.calendar.defaultStart;
  return {
    dateLong: `${formatWeekday(v.date)}, ${formatDayMonthYear(v.date)}`,
    day: String(parseISO(v.date).d),
    month: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" })
      .format(new Date(Date.UTC(parseISO(v.date).y, parseISO(v.date).m - 1, 1)))
      .toUpperCase(),
    time,
    dinner: winner ? `${winner.emoji} ${winner.label}` : "",
    runnerUp: v.foods[1] ? foodOf(v.foods[1])?.label ?? "" : "",
    destination: place ? `${place.emoji} ${place.label}` : "",
  };
}

/** A pseudo-barcode that is always the same for the same date. */
export function barcodeBars(seed: string, count = 46): number[] {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return Array.from({ length: count }, () => {
    h = (h * 1103515245 + 12345) >>> 0;
    return 1 + (h % 3);
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/** Draws the ticket to a PNG and downloads it. */
export async function downloadTicketPNG(v: SavedInvitation): Promise<void> {
  const t = siteConfig.ticket;
  const f = ticketFields(v);
  const W = 1200;
  const H = 520;
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.scale(2, 2);

  const css = getComputedStyle(document.documentElement);
  const serif = css.getPropertyValue("--font-serif").trim() || "Georgia, serif";
  const sans = css.getPropertyValue("--font-sans").trim() || "system-ui, sans-serif";
  try {
    await Promise.all([
      document.fonts.load(`500 40px ${serif}`),
      document.fonts.load(`italic 500 30px ${serif}`),
      document.fonts.load(`500 20px ${sans}`),
    ]);
  } catch {
    /* fall back to whatever is available */
  }

  // paper background + ticket body
  ctx.fillStyle = "#F1E9DD";
  ctx.fillRect(0, 0, W, H);
  const x = 40, y = 40, w = W - 80, h = H - 80, stubX = x + w - 260;
  ctx.shadowColor = "rgba(81,64,52,0.25)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = "#F7F1E7";
  roundRect(ctx, x, y, w, h, 28);
  ctx.fill();
  ctx.shadowColor = "transparent";

  // header band
  ctx.save();
  roundRect(ctx, x, y, w, h, 28);
  ctx.clip();
  ctx.fillStyle = "#A77B55";
  ctx.fillRect(x, y, w, 70);
  ctx.fillStyle = "#E9D6BD";
  ctx.fillRect(stubX, y + 70, w - (stubX - x), h - 70);
  ctx.restore();

  ctx.fillStyle = "#F1E9DD";
  ctx.font = `500 22px ${sans}`;
  ctx.textBaseline = "middle";
  ctx.fillText(t.classLabel, x + 36, y + 35);
  ctx.textAlign = "right";
  ctx.fillText(t.title.toUpperCase(), x + w - 36, y + 35);
  ctx.textAlign = "left";

  // perforation + notches
  ctx.strokeStyle = "#D8C4AD";
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(stubX, y + 70);
  ctx.lineTo(stubX, y + h);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#F1E9DD";
  [y + 70, y + h].forEach((cy) => {
    ctx.beginPath();
    ctx.arc(stubX, cy, 16, 0, Math.PI * 2);
    ctx.fill();
  });

  const field = (label: string, value: string, fx: number, fy: number, size = 34, maxW = 400) => {
    ctx.fillStyle = "#A77B55";
    ctx.font = `500 15px ${sans}`;
    ctx.fillText(label.toUpperCase(), fx, fy);
    ctx.fillStyle = "#514034";
    ctx.font = `500 ${size}px ${serif}`;
    let text = value;
    while (ctx.measureText(text).width > maxW && text.length > 4) text = text.slice(0, -2);
    ctx.fillText(text === value ? text : `${text}…`, fx, fy + size * 0.95);
  };

  const c1 = x + 36;
  const c2 = x + 36 + 330;
  field("Date", f.dateLong, c1, y + 120, 36, 560);
  field("Time", f.time, x + 36 + 600, y + 120, 36, 200);
  field("Dinner", f.dinner.replace(/^\S+\s/, ""), c1, y + 210, 34, 300);
  field("Destination", f.destination.replace(/^\S+\s/, ""), c2, y + 210, 34, 420);
  field("Passenger", t.passenger, c1, y + 300, 30, 300);
  field("Driver", t.driver, c2, y + 300, 30, 300);
  field("Seat", t.seat, c1, y + 380, 28, 300);
  field("Return", t.returnLine, c2, y + 380, 28, 420);

  // stub: big date + barcode
  ctx.fillStyle = "#514034";
  ctx.textAlign = "center";
  const cx = stubX + (x + w - stubX) / 2;
  ctx.font = `500 96px ${serif}`;
  ctx.fillText(f.day, cx, y + 170);
  ctx.fillStyle = "#A77B55";
  ctx.font = `500 24px ${sans}`;
  ctx.fillText(f.month, cx, y + 230);
  let bx = cx - 88;
  ctx.fillStyle = "#514034";
  barcodeBars(v.date).forEach((b) => {
    ctx.fillRect(bx, y + h - 120, b, 70);
    bx += b + 2;
  });
  ctx.textAlign = "left";

  if (v.signature) {
    try {
      const img = await loadImage(v.signature);
      ctx.fillStyle = "#A77B55";
      ctx.font = `500 15px ${sans}`;
      ctx.fillText("SIGNATURE", x + 36 + 600, y + 300);
      ctx.globalAlpha = 0.95;
      ctx.drawImage(img, x + 36 + 600, y + 312, 170, (170 * img.height) / img.width);
      ctx.globalAlpha = 1;
    } catch {
      /* ignore a broken signature */
    }
  }

  const blob: Blob | null = await new Promise((res) => canvas.toBlob(res, "image/png"));
  if (!blob) throw new Error("no blob");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "our-little-date-ticket.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
