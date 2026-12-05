"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Stage from "@/components/ui/Stage";

/** Màn trêu nhỏ sau chương 3: "mơ đi cưng". */
export default function Tease({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  return (
    <Stage label="Trêu em một chút">
      <motion.div
        initial={{ scale: reduce ? 1 : 0, rotate: reduce ? 0 : -30 }}
        animate={reduce ? { scale: 1 } : { scale: 1, rotate: [0, -10, 10, -8, 8, 0] }}
        transition={{ type: "spring", stiffness: 220, damping: 12, rotate: { delay: 0.6, duration: 0.9 } }}
        className="mb-6 text-[4.5rem] leading-none drop-shadow-[0_0_24px_rgba(246,221,165,0.5)]"
        aria-hidden
      >
        😜
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="gold-text font-script text-[2.8rem] leading-[1.05] [text-wrap:balance]"
      >
        Haha, trêu em thôi
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="mx-auto mt-6 max-w-[17rem] [text-wrap:balance] font-display text-[1.5rem] italic leading-snug text-mocha"
      >
        Em làm gì mà có được chọn, mơ đi cưng…
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        className="mt-4 max-w-[16rem] [text-wrap:balance] text-[14px] text-muted"
      >
        Mà anh vẫn ghi nhớ hết những gì em chọn rồi nha ♡
      </motion.p>
      <motion.div initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3, duration: 0.6 }} className="mt-9">
        <Button onClick={onDone}>
          Hứ, đi tiếp đi anh <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      </motion.div>
    </Stage>
  );
}
