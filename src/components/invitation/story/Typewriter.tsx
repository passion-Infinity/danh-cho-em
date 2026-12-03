"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Props = { text: string; speed?: number; className?: string; onDone?: () => void };

/** Types text out letter by letter. Shows everything at once for reduced motion. */
export default function Typewriter({ text, speed = 24, className = "", onDone }: Props) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    setN(0);
    if (reduce) {
      setN(text.length);
      onDone?.();
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) {
        clearInterval(id);
        onDone?.();
      }
    }, speed);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, reduce]);

  return (
    <p className={className} aria-label={text}>
      <span aria-hidden>
        {text.slice(0, n)}
        <span className="opacity-0">{text.slice(n)}</span>
      </span>
    </p>
  );
}
