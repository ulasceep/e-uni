import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        lacivert: {
          50: "#eef2f9",
          100: "#d5deef",
          200: "#aabcdd",
          400: "#4c6aa6",
          600: "#1f3a72",
          700: "#172d5a",
          800: "#112245",
          900: "#0b1730",
        },
        altin: {
          300: "#e9cf86",
          400: "#dcb757",
          500: "#c99a2e",
          600: "#a87c1d",
        },
        krem: {
          50: "#fdfbf6",
          100: "#f8f3e7",
          200: "#efe6cf",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "'Times New Roman'", "serif"],
        sans: ["system-ui", "-apple-system", "'Segoe UI'", "Roboto", "Arial", "sans-serif"],
      },
      boxShadow: {
        kart: "0 1px 2px rgba(11,23,48,.06), 0 4px 16px rgba(11,23,48,.06)",
      },
    },
  },
  plugins: [],
} satisfies Config;
