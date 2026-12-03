"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type BlowState = "idle" | "listening" | "unavailable";

/**
 * Optional "blow into the microphone" support. Detects a sustained burst of
 * low-frequency noise (breath on the mic). Fails softly: the on-screen button
 * always remains the primary way to blow out the candles.
 */
export function useBlowDetector(onBlow: () => void) {
  const [state, setState] = useState<BlowState>("idle");
  const stopRef = useRef<() => void>(() => {});
  const onBlowRef = useRef(onBlow);
  onBlowRef.current = onBlow;

  const stop = useCallback(() => {
    stopRef.current();
    stopRef.current = () => {};
    setState((s) => (s === "listening" ? "idle" : s));
  }, []);

  const start = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setState("unavailable");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AC();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);

      let raf = 0;
      let frames = 0;
      let baseline = 0;
      let loud = 0;
      let cancelled = false;

      const cleanup = () => {
        cancelled = true;
        cancelAnimationFrame(raf);
        stream.getTracks().forEach((t) => t.stop());
        void ctx.close().catch(() => {});
      };
      stopRef.current = cleanup;

      const tick = () => {
        if (cancelled) return;
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);

        if (frames < 25) {
          baseline = Math.max(baseline, rms); // learn the room's noise floor
          frames++;
        } else {
          loud = rms > Math.max(0.1, baseline * 4) ? loud + 1 : Math.max(0, loud - 2);
          if (loud >= 16) {
            cleanup();
            stopRef.current = () => {};
            setState("idle");
            onBlowRef.current();
            return;
          }
        }
        raf = requestAnimationFrame(tick);
      };
      setState("listening");
      raf = requestAnimationFrame(tick);
    } catch {
      setState("unavailable");
    }
  }, []);

  useEffect(() => () => stopRef.current(), []);

  return { state, start, stop };
}
