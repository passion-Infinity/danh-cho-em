import { siteConfig } from "@/config/site";

type Listener = () => void;
export type MusicMode = "ambient" | "festive";

type Piece = { title: string; unit: number; events: [number, number][]; loops: number; pad?: number[][] };

const R = 0; // rest
const FUR_ELISE: [number, number][] = [
  [76, 0.5], [75, 0.5], [76, 0.5], [75, 0.5], [76, 0.5], [71, 0.5], [74, 0.5], [72, 0.5], [69, 1.5], [R, 0.5],
  [60, 0.5], [64, 0.5], [69, 0.5], [71, 1.5], [R, 0.5], [64, 0.5], [68, 0.5], [71, 0.5], [72, 1.5], [R, 1],
];
const arp = (chords: number[][]): [number, number][] =>
  chords.flatMap((c) => [0, 1, 2, 3, 2, 1, 2, 1].map((i): [number, number] => [c[i] + 12, 0.5]));
const CANON = arp([[62, 66, 69, 74], [57, 61, 64, 69], [59, 62, 66, 71], [54, 57, 61, 66], [55, 59, 62, 67], [62, 66, 69, 74], [55, 59, 62, 67], [57, 61, 64, 69]]);
const GREENSLEEVES: [number, number][] = [
  [69, 0.5], [72, 1], [74, 0.5], [76, 0.75], [77, 0.25], [76, 0.5], [74, 1], [71, 0.5], [67, 0.75], [69, 0.25], [71, 0.5], [72, 1], [69, 0.5], [69, 0.75], [68, 0.25], [69, 0.5], [71, 1], [68, 0.5], [64, 1.5], [R, 0.5],
];
const HB: [number, number][] = [
  [67, 0.75], [67, 0.25], [69, 1], [67, 1], [72, 1], [71, 2], [67, 0.75], [67, 0.25], [69, 1], [67, 1], [74, 1], [72, 2],
  [67, 0.75], [67, 0.25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 1], [77, 0.75], [77, 0.25], [76, 1], [72, 1], [74, 1], [72, 2], [R, 1],
];
const PIECES: Piece[] = [
  { title: "Nhạc hộp · Für Elise", unit: 0.3, events: FUR_ELISE, loops: 2 },
  { title: "Nhạc hộp · Canon", unit: 0.26, events: CANON, loops: 1 },
  { title: "Nhạc hộp · Greensleeves", unit: 0.42, events: GREENSLEEVES, loops: 2 },
];
const FESTIVE: Piece = { title: "Chúc mừng sinh nhật", unit: 0.5, events: HB, loops: 99 };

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
  private piece = 0;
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
          this.piece++;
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
    this.piece++;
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
