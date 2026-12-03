import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F1E9DD",
        paper: "#F7F1E7",
        milk: "#D8C4AD",
        mocha: "#514034",
        caramel: "#A77B55",
        champagne: "#E9D6BD",
        muted: "#8C7968",
        dusk: { top: "#5B4638", bottom: "#33261F" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { "4xl": "2rem" },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(81,64,52,0.28)",
        lift: "0 22px 44px -18px rgba(81,64,52,0.38)",
      },
      keyframes: {
        flicker: {
          "0%,100%": { transform: "scale(1,1) rotate(0deg)" },
          "20%": { transform: "scale(0.94,1.08) rotate(-2deg)" },
          "40%": { transform: "scale(1.04,0.95) rotate(1.5deg)" },
          "60%": { transform: "scale(0.96,1.06) rotate(-1deg)" },
          "80%": { transform: "scale(1.03,0.97) rotate(2deg)" },
        },
        glow: {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        flicker: "flicker 1.4s ease-in-out infinite",
        glow: "glow 3.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
