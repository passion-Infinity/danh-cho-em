import type { Config } from "tailwindcss";

/**
 * "Giấy mỹ thuật & ánh nến".
 * Token names are kept semantic so components read the same in any theme:
 *   cream     page background        mocha     main text (warm charcoal brown)
 *   paper     glass surface base     muted     secondary text
 *   milk      hairlines / borders    caramel   bronze accent for small labels
 *   champagne soft highlight surface
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6F0",
        paper: "#FFFCF7",
        milk: "#D9C7AE",
        mocha: "#2C221E",
        caramel: "#9A7442",
        champagne: "#F1E7D6",
        muted: "#7A6A5E",
        wine: "#8B2635",
        gold: { 300: "#E6D2B0", 400: "#C59B6D", 500: "#B08650", 600: "#8E6A3A" },
        night: { 900: "#2C221E", 800: "#3A2E28", 700: "#4A3C34" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { "4xl": "2rem" },
      boxShadow: {
        soft: "0 10px 30px -14px rgba(44,34,30,0.22)",
        lift: "0 24px 50px -22px rgba(44,34,30,0.35)",
        glow: "0 0 30px -6px rgba(197,155,109,0.55)",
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
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(139,38,53,0.0), 0 0 14px 2px rgba(139,38,53,0.28)" },
          "50%": { boxShadow: "0 0 0 6px rgba(139,38,53,0.06), 0 0 26px 6px rgba(139,38,53,0.42)" },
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
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        eq: "eq 0.9s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
