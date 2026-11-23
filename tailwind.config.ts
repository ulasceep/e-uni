import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Ana renk: açık / gök mavisi
        mavi: {
          50: "#f3f9ff",
          100: "#e4f1ff",
          200: "#c9e3ff",
          300: "#a0cfff",
          400: "#68b4fb",
          500: "#3e9bf2",
          600: "#2580dc",
          700: "#1d68b8",
          800: "#1c518d",
          900: "#1b3558",
        },
        // Pastel vurgular (zemin + koyu yazı rengi çiftleri)
        lila: { DEFAULT: "#ece6ff", koyu: "#6a4fd6" },
        nane: { DEFAULT: "#daf5ea", koyu: "#1d8a5b" },
        seftali: { DEFAULT: "#ffe7da", koyu: "#c4552a" },
        limon: { DEFAULT: "#fff5c9", koyu: "#8f7100" },
        pembe: { DEFAULT: "#ffe2ee", koyu: "#c23a76" },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "-apple-system", "'Segoe UI'", "Roboto", "Arial", "sans-serif"],
      },
      boxShadow: {
        kart: "0 1px 2px rgba(27,53,88,.04), 0 8px 24px rgba(37,128,220,.08)",
        kabarik: "0 12px 32px rgba(37,128,220,.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
