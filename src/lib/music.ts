import { siteConfig } from "@/config/site";

type Listener = () => void;
export type MusicMode = "ambient" | "festive";

type Piece = { title: string; unit: number; events: [number, number][]; loops: number; pad?: number[][] };

const R = 0; // rest
const up = (ev: [number, number][], n = 12): [number, number][] => ev.map(([m, d]) => [m ? m + n : 0, d]);
const JINGLE_BELLS: [number, number][] = [
  [76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2], [76, 1], [79, 1], [72, 1.5], [74, 0.5], [76, 4],
  [77, 1], [77, 1], [77, 1.5], [77, 0.5], [77, 1], [76, 1], [76, 1], [76, 0.5], [76, 0.5], [76, 1], [74, 1], [74, 1], [76, 1], [74, 2], [79, 2], [R, 2],
];
const SILENT_NIGHT: [number, number][] = [
  [67, 1.5], [69, 0.5], [67, 1], [64, 3], [67, 1.5], [69, 0.5], [67, 1], [64, 3],
  [74, 2], [74, 1], [71, 3], [72, 2], [72, 1], [67, 3],
  [69, 2], [69, 1], [72, 1.5], [71, 0.5], [69, 1], [67, 1.5], [69, 0.5], [67, 1], [64, 3],
  [69, 2], [69, 1], [72, 1.5], [71, 0.5], [69, 1], [67, 1.5], [69, 0.5], [67, 1], [64, 3],
  [74, 2], [74, 1], [77, 1.5], [74, 0.5], [71, 1], [72, 3], [76, 3],
  [72, 1], [67, 1], [64, 1], [67, 1.5], [65, 0.5], [62, 1], [60, 3], [R, 2],
];
const WISH_XMAS: [number, number][] = up([
  [62, 1], [67, 1], [67, 0.5], [69, 0.5], [67, 0.5], [66, 0.5], [64, 1], [64, 1], [64, 1],
  [69, 1], [69, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [66, 1], [62, 1], [62, 1],
  [71, 1], [71, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 1], [64, 1], [62, 0.5], [62, 0.5],
  [64, 1], [69, 1], [66, 1], [67, 2], [R, 2],
]);
const JOY: [number, number][] = [
  [72, 1.5], [71, 0.5], [69, 1], [67, 1.5], [65, 0.5], [64, 1], [62, 1], [60, 2], [R, 0.5],
  [67, 1], [69, 2], [69, 1], [71, 2], [71, 1], [72, 3], [72, 1],
  [72, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [67, 1.5], [65, 0.5], [64, 0.5], [72, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [67, 1.5], [65, 0.5],
  [64, 0.5], [64, 0.5], [64, 0.5], [64, 0.5], [64, 0.5], [65, 0.5], [67, 1], [65, 0.5], [64, 0.5], [62, 0.5], [62, 0.5], [62, 0.5], [62, 0.5], [62, 1], [60, 3], [R, 1],
];
const DECK: [number, number][] = [
  [72, 1.5], [70, 0.5], [69, 1], [67, 1], [65, 1], [67, 1], [69, 1], [65, 1],
  [67, 0.75], [69, 0.25], [70, 0.5], [67, 0.5], [69, 1.5], [67, 0.5], [65, 1], [64, 1], [65, 2], [R, 1],
];
const RUDOLPH: [number, number][] = [
  [67, 0.75], [69, 0.25], [67, 1], [64, 1], [72, 1], [69, 1], [67, 2], [R, 0.5],
  [67, 0.75], [69, 0.25], [67, 1], [69, 1], [67, 1], [72, 3], [R, 1],
  [64, 0.75], [65, 0.25], [64, 1], [62, 1], [60, 1], [62, 1], [64, 2], [R, 1],
];
const SANTA: [number, number][] = [
  [67, 0.5], [64, 0.5], [65, 0.5], [67, 1.5], [67, 0.5], [67, 1],
  [69, 0.5], [71, 0.5], [72, 1.5], [72, 0.5], [72, 1],
  [64, 0.5], [65, 0.5], [67, 1.5], [67, 0.5], [67, 1],
  [69, 1], [67, 1], [65, 1], [64, 1], [62, 1], [64, 1], [60, 3], [R, 1],
];
const TREE: [number, number][] = [
  [60, 1], [65, 1.5], [65, 0.5], [65, 1], [67, 1], [69, 1.5], [69, 0.5], [69, 1],
  [67, 1], [69, 0.5], [70, 0.5], [72, 1.5], [69, 0.5], [67, 1], [65, 3], [R, 1],
];
const PIECES: Piece[] = [
  { title: "Jingle Bells", unit: 0.3, events: JINGLE_BELLS, loops: 1 },
  { title: "Deck the Halls", unit: 0.3, events: DECK, loops: 1 },
  { title: "Rudolph the Red-Nosed Reindeer", unit: 0.34, events: RUDOLPH, loops: 1 },
  { title: "Silent Night", unit: 0.45, events: SILENT_NIGHT, loops: 1 },
  { title: "Santa Claus Is Comin' to Town", unit: 0.3, events: SANTA, loops: 1 },
  { title: "O Christmas Tree", unit: 0.42, events: TREE, loops: 1 },
  { title: "Joy to the World", unit: 0.34, events: JOY, loops: 1 },
  { title: "We Wish You a Merry Christmas", unit: 0.38, events: WISH_XMAS, loops: 1 },
];
const FESTIVE: Piece = { title: "Jingle Bells", unit: 0.26, events: JINGLE_BELLS, loops: 99 };

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

/**
 * Music engine. If siteConfig.music.tracks has files (in /public/music) it plays that
 * playlist, otherwise a gentle music-box synth that cycles through a few classics.
 * Must be started from a user gesture (browser autoplay rules).
 */
class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer = 0;
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private nextTime = 0;
  private idx = 0;
  private loop = 0;
  private piece = Math.floor(Math.random() * PIECES.length);
  private order: number[] = [];
  private trackIdx = 0;
  playing = false;
  mode: MusicMode = "ambient";
  title = "";

  subscribe = (l: Listener) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
  private emit() {
    this.listeners.forEach((l) => l());
  }

  private files() {
    return siteConfig.music.tracks.filter((t) => t.src);
  }

  private ensure() {
    if (this.ctx) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
  }

  private bell(freq: number, t: number, dur: number, vol: number) {
    if (!this.ctx || !this.master) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(this.master);
    for (const [mult, v] of [[1, 1], [2.01, 0.28], [3.98, 0.1]] as const) {
      const o = this.ctx.createOscillator();
      const og = this.ctx.createGain();
      o.frequency.value = freq * mult;
      og.gain.value = v;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  /** Shuffled playlist: every song once, in a fresh random order, never repeating across the seam. */
  private advance() {
    if (!this.order.length) {
      const o = PIECES.map((_, i) => i);
      for (let i = o.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [o[i], o[j]] = [o[j], o[i]];
      }
      if (o[0] === this.piece && o.length > 1) o.push(o.shift() as number);
      this.order = o;
    }
    this.piece = this.order.shift() as number;
  }

  private cur(): Piece {
    return this.mode === "festive" ? FESTIVE : PIECES[this.piece % PIECES.length];
  }

  private schedule = () => {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;
    while (this.nextTime < ctx.currentTime + 0.4) {
      const p = this.cur();
      const [n, d] = p.events[this.idx];
      if (n) this.bell(midi(n), this.nextTime, this.mode === "festive" ? 1.4 : 1.8, this.mode === "festive" ? 0.2 : 0.14);
      this.nextTime += d * p.unit;
      this.idx++;
      if (this.idx >= p.events.length) {
        this.idx = 0;
        this.loop++;
        if (this.mode === "ambient" && this.loop >= p.loops) {
          this.loop = 0;
          this.advance();
          this.title = this.cur().title;
          this.nextTime += 0.8;
          this.emit();
        }
        if (this.mode === "festive") this.nextTime += 1;
      }
    }
  };

  private playFile() {
    const f = this.files();
    const t = f[this.trackIdx % f.length];
    this.audio?.pause();
    this.audio = new Audio(t.src);
    this.audio.volume = 0.75;
    this.audio.onended = () => {
      this.trackIdx++;
      this.playFile();
    };
    this.title = t.title;
    void this.audio.play().catch(() => {
      this.playing = false;
      this.emit();
    });
    this.emit();
  }

  async start() {
    if (typeof window === "undefined" || this.playing) return;
    this.playing = true;
    if (this.files().length) {
      this.playFile();
      return;
    }
    this.ensure();
    if (!this.ctx || !this.master) {
      this.playing = false;
      this.emit();
      return;
    }
    await this.ctx.resume().catch(() => {});
    this.idx = 0;
    this.loop = 0;
    this.nextTime = this.ctx.currentTime + 0.1;
    this.title = this.cur().title;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.9, this.ctx.currentTime + 1.2);
    window.clearInterval(this.timer);
    this.timer = window.setInterval(this.schedule, 120);
    this.emit();
  }

  stop() {
    this.playing = false;
    window.clearInterval(this.timer);
    this.audio?.pause();
    this.audio = null;
    if (this.ctx && this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
    }
    this.emit();
  }

  toggle() {
    if (this.playing) this.stop();
    else void this.start();
  }

  next() {
    if (this.files().length) {
      this.trackIdx++;
      if (this.playing) this.playFile();
      return;
    }
    this.advance();
    this.idx = 0;
    this.loop = 0;
    this.title = this.cur().title;
    if (this.ctx) this.nextTime = this.ctx.currentTime + 0.1;
    this.emit();
  }

  setMode(mode: MusicMode) {
    if (this.mode === mode) return;
    this.mode = mode;
    this.idx = 0;
    this.loop = 0;
    this.title = this.cur().title;
    if (this.ctx) this.nextTime = this.ctx.currentTime + 0.15;
    this.emit();
  }

  /** Short sparkle for little surprises. Safe to call when music is off. */
  sparkle() {
    this.ensure();
    if (!this.ctx || !this.master) return;
    void this.ctx.resume().catch(() => {});
    const base = this.ctx.currentTime + 0.02;
    if (!this.playing) this.master.gain.value = 0.9;
    [84, 88, 91, 96].forEach((n, i) => this.bell(midi(n), base + i * 0.09, 1.2, 0.12));
    if (!this.playing) window.setTimeout(() => !this.playing && this.master && (this.master.gain.value = 0), 1800);
  }
}

export const music = new MusicEngine();
