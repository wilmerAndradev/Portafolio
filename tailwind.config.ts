import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        space: ["var(--font-space)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        background: "#030712",
        accent: {
          DEFAULT: "#0052FF",
          glow: "rgba(0, 82, 255, 0.12)",
          hover: "rgba(0, 82, 255, 0.6)",
        },
        glass: {
          bg: "rgba(255, 255, 255, 0.04)",
          border: "rgba(255, 255, 255, 0.08)",
          "border-accent": "rgba(0, 82, 255, 0.4)",
        }
      },
    },
  },
  plugins: [],
};
export default config;
