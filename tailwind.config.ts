import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#16302A",
          50: "#F1F5F3",
          100: "#DCE6E1",
          200: "#B4C9BF",
          300: "#8AAB9C",
          400: "#5E8574",
          500: "#3E6353",
          600: "#294A3E",
          700: "#1F3B31",
          800: "#16302A",
          900: "#0D1E19",
          950: "#08130F",
        },
        gold: {
          DEFAULT: "#C9A24B",
          50: "#FBF7EE",
          100: "#F4E9D0",
          200: "#E8D3A1",
          300: "#DCBD73",
          400: "#D2AC5B",
          500: "#C9A24B",
          600: "#A8813A",
          700: "#7F6230",
          800: "#5C4726",
          900: "#3D2F1A",
        },
        sage: {
          DEFAULT: "#7C9885",
          100: "#E4EBE5",
          300: "#B3C4B7",
          500: "#7C9885",
        },
        parchment: "#F5F1E6",
        ink: "#14140F",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-publicsans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      backgroundImage: {
        "cell-grid":
          "radial-gradient(circle at 1px 1px, rgba(201,162,75,0.18) 1px, transparent 0)",
      },
      keyframes: {
        pulseRing: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(1.06)", opacity: "0.9" },
        },
        rise: {
          "0%": { transform: "translateY(14px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        pulseRing: "pulseRing 4.5s ease-in-out infinite",
        rise: "rise 0.7s ease forwards",
      },
    },
  },
  plugins: [],
};
export default config;
