import type { Config } from "tailwindcss";

// Theme-aware colors: every token resolves to a CSS variable defined in
// globals.css, so `text-white`, `bg-gray-900`, `from-emerald-300` etc. flip
// automatically between dark and light mode.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "375px",
      md: "768px",
      lg: "1200px",
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        md: "2rem",
      },
    },
    extend: {
      colors: {
        white: v("fg"),
        gray: {
          700: v("g700"),
          800: v("g800"),
          900: v("g900"),
          950: v("g950"),
        },
        emerald: {
          200: v("em200"),
          300: v("em300"),
          400: v("em400"),
        },
        sky: {
          400: v("sky400"),
        },
        onaccent: v("onaccent"),
        ink: "#0b0d14",
      },
      fontFamily: {
        sans: "var(--font-sans)",
        serif: "var(--font-serif)",
        mono: "var(--font-mono)",
      },
      animation: {
        "ping-large": "ping-large 1s ease-in-out infinite",
        "move-left": "move-left 1s linear infinite",
        "move-right": "move-right 1s linear infinite",
        "gradient-shift": "gradient-shift 8s ease-in-out infinite",
        "spin-slow": "spin 6s linear infinite",
        blink: "blink 1s steps(2, start) infinite",
        eq: "eq 1s ease-in-out infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "ping-large": {
          "75%, 100%": { transform: "scale(3)", opacity: "0" },
        },
        "move-left": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "move-right": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        blink: {
          to: { visibility: "hidden" },
        },
        eq: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
