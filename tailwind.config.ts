import type { Config } from "tailwindcss";

/**
 * "Midnight Sparkle & Warm Candlelight".
 * Token names are kept semantic so components read the same in any theme:
 *   cream     page background        mocha     main text (warm ivory)
 *   paper     glass surface base     muted     secondary text
 *   milk      hairlines / borders    caramel   candle-gold accent
 *   champagne soft highlight surface
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#0F0C18",
        paper: "#1D1727",
        milk: "#8A7360",
        mocha: "#F3E6CF",
        caramel: "#E3AE6E",
        champagne: "#3A2E40",
        muted: "#B5A596",
        gold: { 300: "#F6DDA5", 400: "#E9C27F", 500: "#D9A55B", 600: "#B9823D" },
        lt: { cream: "#FBF5EA", beige: "#EADBC6", coffee: "#A47E64", blush: "#E8CBC3", gold: "#C8A15F", brown: "#4A2F25", wine: "#7B2D3B", muted: "#8A7566", paper: "#FFFBF3" },
        night: { 900: "#0A0812", 800: "#0F0C18", 700: "#171225" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      borderRadius: { "4xl": "2rem" },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(0,0,0,0.55)",
        lift: "0 22px 50px -18px rgba(0,0,0,0.7)",
        glow: "0 0 40px -4px rgba(233,194,127,0.55)",
      },
      keyframes: {
        flicker: {
          "0%,100%": { transform: "scale(1,1) rotate(0deg)" },
          "20%": { transform: "scale(0.94,1.08) rotate(-2deg)" },
          "40%": { transform: "scale(1.04,0.95) rotate(1.5deg)" },
          "60%": { transform: "scale(0.96,1.06) rotate(-1deg)" },
          "80%": { transform: "scale(1.03,0.97) rotate(2deg)" },
        },
        glow: { "0%,100%": { opacity: "0.55" }, "50%": { opacity: "0.95" } },
        wiggle: {
          "0%,100%": { transform: "rotate(0deg) translateY(0)" },
          "15%": { transform: "rotate(-5deg) translateY(-3px)" },
          "30%": { transform: "rotate(5deg) translateY(0)" },
          "45%": { transform: "rotate(-3deg) translateY(-2px)" },
          "60%": { transform: "rotate(0deg)" },
        },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        eq: { "0%,100%": { transform: "scaleY(0.3)" }, "50%": { transform: "scaleY(1)" } },
        shimmer: { "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } },
      },
      animation: {
        flicker: "flicker 1.4s ease-in-out infinite",
        glow: "glow 3.6s ease-in-out infinite",
        wiggle: "wiggle 2.6s ease-in-out infinite",
        spinSlow: "spinSlow 5s linear infinite",
        eq: "eq 0.9s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
