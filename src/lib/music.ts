import { siteConfig } from "@/config/site";

export type MusicMode = "ambient" | "festive";
type Listener = () => void;

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);
// Happy Birthday in C: [midi note, beats]
const HB: [number, number][] = [
  [67, 0.75], [67, 0.25], [69, 1], [67, 1], [72, 1], [71, 2],
  [67, 0.75], [67, 0.25], [69, 1], [67, 1], [74, 1], [72, 2],
  [67, 0.75], [67, 0.25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 1],
  [77, 0.75], [77, 0.25], [76, 1], [72, 1], [74, 1], [72, 2],
];
const AMBIENT_SCALE = [57, 60, 62, 64, 67, 69, 72, 74, 76];
const PAD_CHORDS = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]];

/**
 * Tiny music engine. Plays an optional audio file if configured in
 * siteConfig.music, otherwise a gentle music-box synth made with WebAudio.
 * Must be started from a user gesture (browser autoplay rules).
 */
class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer = 0;
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private step = 0;
  private nextTime = 0;
  private noteIdx = 0;
  playing = false;
  mode: MusicMode = "ambient";

  subscribe = (l: Listener) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
  private emit() {
    this.listeners.forEach((l) => l());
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
      o.type = "sine";
      o.frequency.value = freq * mult;
      og.gain.value = v;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  private pad(notes: number[], t: number, dur: number) {
    if (!this.ctx || !this.master) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.05, t + dur * 0.4);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    g.connect(this.master);
    for (const n of notes) {
      const o = this.ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = midi(n);
      o.connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  private schedule = () => {
    const ctx = this.ctx;
    if (!ctx || !this.playing || this.audio) return;
    while (this.nextTime < ctx.currentTime + 0.4) {
      if (this.mode === "festive") {
        const [n, beats] = HB[this.step % HB.length];
        const beat = 0.5;
        this.bell(midi(n), this.nextTime, 1.4, 0.2);
        if (this.step % HB.length === 0) this.pad([48, 55, 60, 64], this.nextTime, 6);
        this.nextTime += beats * beat;
        this.step++;
        if (this.step % HB.length === 0) this.nextTime += 1;
      } else {
        const beat = 0.62;
        if (this.step % 8 === 0) this.pad(PAD_CHORDS[(this.step / 8) % PAD_CHORDS.length | 0], this.nextTime, 5.2);
        if (Math.random() < 0.7) {
          this.noteIdx = Math.max(0, Math.min(AMBIENT_SCALE.length - 1, this.noteIdx + Math.floor(Math.random() * 5) - 2));
          this.bell(midi(AMBIENT_SCALE[this.noteIdx]), this.nextTime, 2, 0.1);
        }
        this.nextTime += beat;
        this.step++;
      }
    }
  };

  private src(): string {
    const m = siteConfig.music;
    return (this.mode === "festive" ? m.festiveSrc || m.ambientSrc : m.ambientSrc) || "";
  }

  async start() {
    if (typeof window === "undefined") return;
    this.playing = true;
    const src = this.src();
    if (src) {
      this.audio?.pause();
      this.audio = new Audio(src);
      this.audio.loop = true;
      this.audio.volume = 0.7;
      await this.audio.play().catch(() => {
        this.playing = false;
      });
      this.emit();
      return;
    }
    this.ensure();
    if (!this.ctx || !this.master) {
      this.playing = false;
      this.emit();
      return;
    }
    await this.ctx.resume().catch(() => {});
    this.step = 0;
    this.nextTime = this.ctx.currentTime + 0.1;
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

  /** Switch tune; keeps playing if it was playing. */
  setMode(mode: MusicMode) {
    if (this.mode === mode) return;
    this.mode = mode;
    this.step = 0;
    if (this.ctx) this.nextTime = this.ctx.currentTime + 0.15;
    if (this.playing && this.src()) void this.start();
  }
}

export const music = new MusicEngine();
