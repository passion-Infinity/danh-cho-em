"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type Variant = "primary" | "wine" | "soft" | "ghost";

const variants: Record<Variant, string> = {
  /** quiet outlined button in bronze */
  primary:
    "border border-gold-400 bg-paper/70 text-mocha shadow-soft hover:bg-champagne disabled:border-milk disabled:bg-transparent disabled:text-muted/60 disabled:shadow-none",
  wine: "bg-wine text-[#fbefe9] shadow-soft hover:bg-[#7a1f2d] disabled:bg-muted/40 disabled:text-paper/70 disabled:shadow-none",
  soft: "border border-gold-400/70 bg-champagne text-mocha hover:bg-[#ead9bd]",
  ghost: "border border-milk bg-transparent text-mocha hover:bg-champagne/60",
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
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium tracking-wide transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

export default Button;
