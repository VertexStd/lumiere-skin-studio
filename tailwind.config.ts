import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1F2937",
        gold: "#C8A96A",
        goldSoft: "#DCC698",
        sage: "#DDE7E2",
        cream: "#FAF7F2",
        bodytext: "var(--text-body)",
        line: "var(--line)",
        success: "#16A34A",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        wrap: "1180px",
      },
      keyframes: {
        pulseRing: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.7" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        scrollLeft: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        sweep: {
          to: { strokeDashoffset: "-1000" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        pulseRing: "pulseRing 6s ease-in-out infinite",
        scrollLeft: "scrollLeft 32s linear infinite",
        sweep: "sweep 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
