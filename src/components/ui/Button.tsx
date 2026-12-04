"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type Variant = "primary" | "soft" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-gold-300 to-gold-500 text-night-900 shadow-glow hover:from-[#fff0c4] disabled:from-muted/40 disabled:to-muted/40 disabled:text-night-900/60 disabled:shadow-none",
  soft: "border border-gold-500/40 bg-champagne/70 text-mocha backdrop-blur hover:bg-champagne",
  ghost: "border border-milk/50 bg-transparent text-mocha hover:bg-paper/60",
};

type Props = HTMLMotionProps<"button"> & { variant?: Variant };

const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", className = "", children, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      whileTap={rest.disabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold tracking-wide transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

export default Button;
