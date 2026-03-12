import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
        arabic: ["var(--font-noto-arabic)", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f0f4ff",
          100: "#e0eaff",
          200: "#c7d7fe",
          300: "#a5bcfc",
          400: "#8098f9",
          500: "#6172ef",
          600: "#4a52e3",
          700: "#3b41c8",
          800: "#3137a1",
          900: "#1a2163",
          950: "#111540",
        },
        gold: {
          400: "#e4b74a",
          500: "#d4a017",
          600: "#b8891a",
        },
        neutral: {
          50: "#f8f9fc",
          100: "#f1f3f9",
          200: "#e4e8f0",
          300: "#ced5e3",
          400: "#9aa3b8",
          500: "#6b7694",
          600: "#4e5872",
          700: "#3b4460",
          800: "#252e4a",
          900: "#141c35",
          950: "#0a1022",
        },
      },
      backgroundImage: {
        "hero-pattern":
          "linear-gradient(135deg, #111540 0%, #1a2163 40%, #3137a1 100%)",
        "section-pattern":
          "linear-gradient(180deg, #f8f9fc 0%, #ffffff 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
