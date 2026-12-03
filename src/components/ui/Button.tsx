"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type Variant = "primary" | "soft" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "bg-mocha text-cream shadow-lift hover:bg-[#3f3128] disabled:bg-muted/60 disabled:shadow-none",
  soft: "bg-champagne text-mocha hover:bg-[#e0c9a9] border border-milk/70",
  ghost: "bg-transparent text-mocha border border-milk hover:bg-champagne/60",
  light: "bg-cream text-mocha hover:bg-champagne shadow-lift",
};

type Props = HTMLMotionProps<"button"> & { variant?: Variant };

const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", className = "", children, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      whileHover={rest.disabled ? undefined : { y: -2 }}
      whileTap={rest.disabled ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium tracking-wide transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

export default Button;
