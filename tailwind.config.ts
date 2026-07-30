import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff7fa",
          100: "#ffeef4",
          200: "#ffd9e7",
          300: "#ffbdd6",
          400: "#ff8fbb",
          500: "#ff6fa3",
        },
        rosegold: {
          200: "#f4d9d4",
          300: "#e8bfb8",
          400: "#d9a49a",
          500: "#c68a7d",
        },
        lavender: {
          200: "#e6ddf9",
          300: "#cdb9f0",
          400: "#b394e6",
          500: "#9770d6",
        },
        plum: {
          400: "#5c3a6e",
          500: "#432a52",
          600: "#2d1b3d",
          700: "#1c1026",
          900: "#120a1a",
        },
        cream: "#fff9fb",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
        ui: ["var(--font-outfit)", "sans-serif"],
      },
      backgroundImage: {
        "romance-glow":
          "radial-gradient(60% 60% at 50% 20%, rgba(255,143,187,0.35) 0%, rgba(151,112,214,0.15) 45%, rgba(28,16,38,0) 80%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 143, 187, 0.35)",
        "glow-lg": "0 0 80px rgba(179, 148, 230, 0.35)",
        glass: "0 8px 32px rgba(45, 27, 61, 0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(4deg)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 12s linear infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-glow": "pulse-glow 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
