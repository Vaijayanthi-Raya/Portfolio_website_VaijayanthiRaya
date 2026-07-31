import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",
        card: "#12161D",
        line: "#262D38",
        text: "#E9ECF1",
        dim: "#9AA4B2",
        faint: "#626D7A",
        teal: "#4FD8C4",
        purple: "#B39DFA",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
